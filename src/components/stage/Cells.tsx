"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildFormationTexture, FORMATION_ORDER } from "./formations";
import { useStage } from "./store";

const vertexHead = /* glsl */ `
  attribute float aId;
  attribute float aSeed;
  uniform highp sampler2D uData;
  uniform int uFrom;
  uniform int uTo;
  uniform float uMix;
  uniform float uTime;
  uniform float uMotion;
  uniform float uFocus;
  uniform float uFocusOn;
  uniform float uFlip;
  uniform vec3 uPointer;
  varying float vGlow;
  varying float vTint;

  vec4 cell(int formation, int row) {
    return texelFetch(uData, ivec2(int(aId), formation * 3 + row), 0);
  }
  // Light swells and fades as it passes. It must never switch off at once: whole cells would blink.
  float pulseAt(float phase) {
    float t = fract(phase - uTime * 0.16);
    return phase < 0.0 ? 0.0 : smoothstep(0.62, 0.84, t) * (1.0 - smoothstep(0.84, 1.0, t));
  }
  float litBy(float group) {
    return group < -0.5 ? 1.0 : mix(1.0, mix(0.18, 2.4, clamp(1.0 - abs(group - uFocus), 0.0, 1.0)), uFocusOn);
  }
  // Rotation taking +Y to n.
  mat3 alignY(vec3 n) {
    vec3 t = abs(n.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : normalize(cross(vec3(0.0, 1.0, 0.0), n));
    return mat3(t, n, cross(t, n));
  }
`;

const vertexNormal = /* glsl */ `
  vec4 a0 = cell(uFrom, 0); vec4 b0 = cell(uTo, 0);
  vec4 a1 = cell(uFrom, 1); vec4 b1 = cell(uTo, 1);
  vec4 a2 = cell(uFrom, 2); vec4 b2 = cell(uTo, 2);
  // Cells leave one after another rather than all at once.
  float k = clamp(uMix * 1.6 - abs(uFlip - aSeed) * 0.6, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  float flight = sin(k * 3.14159265);

  vec3 cellPos = mix(a0.xyz, b0.xyz, k);
  vec3 drift = vec3(sin(aSeed * 91.7), cos(aSeed * 57.3), sin(aSeed * 33.1 + 1.0));
  cellPos += (normalize(cellPos + 0.001) * 0.7 + drift * 0.75) * flight;
  float size = mix(a0.w, b0.w, k);
  float len = mix(a2.y, b2.y, k);
  vec3 axis = normalize(mix(a1.xyz, b1.xyz, k) + drift * flight * 0.9 + vec3(0.0, 0.0001, 0.0));

  // Light pulses travel along each formation's own path.
  float pulse = mix(pulseAt(a2.x), pulseAt(b2.x), k);
  float lit = mix(litBy(a2.w), litBy(b2.w), k);
  float glow = mix(a1.w, b1.w, k) * lit;
  glow += pulse * (0.35 + glow * 0.6) * uMotion;

  // The pointer parts the cells and warms them.
  vec2 away = cellPos.xy - uPointer.xy;
  float near = exp(-dot(away, away) * 5.0) * uPointer.z;
  cellPos.z += near * 0.28;
  cellPos.xy += normalize(away + 0.0001) * near * 0.1;
  glow += near * 0.55;

  cellPos += axis * (
    // Neighbours bob together, and each keeps its own tiny height, so touching faces never swap places.
    sin(uTime * 0.9 + dot(cellPos, vec3(1.1, 0.8, 0.9))) * 0.012 * uMotion
    + (fract(aId * 0.618034) - 0.5) * 0.016
  );
  vGlow = glow;
  vTint = mix(a2.z, b2.z, k);
  mat3 turn = alignY(axis);
  vec3 objectNormal = turn * normalize(normal / vec3(1.0, max(len, 0.1), 1.0));
`;

const vertexPosition = /* glsl */ `
  vec3 transformed = cellPos + turn * (position * vec3(size, size * len, size));
`;

/** A hexagonal prism with bevelled edges, so each cell catches a highlight. */
function cellGeometry(count: number, bevel: boolean) {
  const profile = bevel
    ? [[0, 0.5], [0.84, 0.5], [1, 0.38], [1, -0.38], [0.84, -0.5], [0, -0.5]]
    : [[0, 0.5], [1, 0.5], [1, -0.5], [0, -0.5]];
  const lathe = new THREE.LatheGeometry(
    profile.reverse().map(([x, y]) => new THREE.Vector2(x, y)),
    6,
  ).toNonIndexed();
  lathe.computeVertexNormals();
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", lathe.getAttribute("position"));
  geometry.setAttribute("normal", lathe.getAttribute("normal"));
  const id = new Float32Array(count);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    id[i] = i;
    // Neighbours share most of their delay; the remainder keeps the edge ragged.
    seed[i] = (i / count) * 0.7 + ((i * 0.618034) % 1) * 0.3;
  }
  geometry.setAttribute("aId", new THREE.InstancedBufferAttribute(id, 1));
  geometry.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 1));
  geometry.instanceCount = count;
  return geometry;
}

const NIGHT = { body: new THREE.Color("#1c5f9f"), metal: 0.5, low: new THREE.Color("#2f9fe0"), high: new THREE.Color("#bfe6ff") };
const DAY = { body: new THREE.Color("#2b7dbd"), metal: 0.12, low: new THREE.Color("#1f86c6"), high: new THREE.Color("#4fb4ea") };

const PLAIN = new THREE.Color("#123f70");

function createMaterial(texture: THREE.Texture) {
  const uniforms = {
    uData: { value: texture },
    uFrom: { value: 0 },
    uTo: { value: 0 },
    uMix: { value: 1 },
    uTime: { value: 0 },
    uMotion: { value: 1 },
    uFocus: { value: 0 },
    uFocusOn: { value: 0 },
    uFlip: { value: 0 },
    uPointer: { value: new THREE.Vector3() },
    uLow: { value: NIGHT.low.clone() },
    uHigh: { value: NIGHT.high.clone() },
    uGain: { value: 1 },
  };
  const material = new THREE.MeshStandardMaterial({ color: NIGHT.body.clone(), metalness: 0.55, roughness: 0.32 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${vertexHead}`)
      .replace("#include <beginnormal_vertex>", vertexNormal)
      .replace("#include <begin_vertex>", vertexPosition);
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying float vGlow;\nvarying float vTint;\nuniform vec3 uLow;\nuniform vec3 uHigh;\nuniform float uGain;",
      )
      .replace(
        "#include <emissivemap_fragment>",
        `vec3 cellLight = mix(uLow, uHigh, clamp(vTint, 0.0, 1.0));
        totalEmissiveRadiance += cellLight * vGlow * uGain;
        // A thin rim of light where a cell turns away from the viewer.
        totalEmissiveRadiance += uLow * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5) * 0.4;`,
      );
  };
  return { material, uniforms };
}

interface CellsProps {
  count: number;
  bevel: boolean;
  reduced: boolean;
  /** Pointer in this group's own coordinates; z is how strongly it acts. */
  pointer: THREE.Vector3;
}

export function Cells({ count, bevel, reduced, pointer }: CellsProps) {
  const texture = useMemo(() => buildFormationTexture(count), [count]);
  const geometry = useMemo(() => cellGeometry(count, bevel), [count, bevel]);
  const mesh = useRef<THREE.Mesh>(null);
  const built = useRef<ReturnType<typeof createMaterial> | null>(null);
  const travel = useRef({ from: 0, to: 0, mix: 1, flip: 0 });

  useEffect(() => {
    const start = FORMATION_ORDER.indexOf(useStage.getState().cue.formation);
    // First sight of the page: cells gather out of the plain into the opening shape.
    travel.current = { from: FORMATION_ORDER.indexOf("field"), to: start, mix: reduced ? 1 : 0.15, flip: 0 };
    built.current = createMaterial(texture);
    if (mesh.current) mesh.current.material = built.current.material;
    return () => built.current?.material.dispose();
  }, [texture, reduced]);
  useEffect(() => () => texture.dispose(), [texture]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    if (!built.current) return;
    const { uniforms, material } = built.current;
    const delta = Math.min(rawDelta, 0.05);
    const { cue, focus } = useStage.getState();
    const trip = travel.current;
    const wanted = FORMATION_ORDER.indexOf(cue.formation);

    if (reduced) {
      trip.from = trip.to = wanted;
      trip.mix = 1;
    } else {
      if (wanted === trip.from && trip.mix < 1) {
        // Turned back half way: fly the same path in reverse.
        [trip.from, trip.to] = [trip.to, trip.from];
        trip.mix = 1 - trip.mix;
        trip.flip = 1 - trip.flip;
      }
      if (trip.mix >= 1 && wanted !== trip.to) {
        trip.from = trip.to;
        trip.to = wanted;
        trip.mix = 0;
        trip.flip = 0;
      }
      // Hurry when the visitor has already scrolled past this shape.
      trip.mix = Math.min(1, trip.mix + delta / (wanted === trip.to ? 1.35 : 0.45));
    }

    uniforms.uFrom.value = trip.from;
    uniforms.uTo.value = trip.to;
    uniforms.uMix.value = trip.mix;
    uniforms.uFlip.value = trip.flip;
    uniforms.uMotion.value = reduced ? 0 : 1;
    if (!reduced) uniforms.uTime.value += delta;
    uniforms.uPointer.value.lerp(pointer, 1 - Math.exp(-8 * delta));

    const palette = cue.tone === "light" ? DAY : NIGHT;
    const ease = reduced ? 1 : 1 - Math.exp(-4 * delta);
    uniforms.uFocusOn.value += ((focus < 0 ? 0 : 1) - uniforms.uFocusOn.value) * ease;
    if (focus >= 0) uniforms.uFocus.value += (focus - uniforms.uFocus.value) * (reduced ? 1 : 1 - Math.exp(-7 * delta));
    // The open plain sits behind long text, so it stays dim.
    const body = cue.formation === "field" ? PLAIN : palette.body;
    material.color.lerp(body, ease);
    material.metalness += (palette.metal - material.metalness) * ease;
    uniforms.uLow.value.lerp(palette.low, ease);
    uniforms.uHigh.value.lerp(palette.high, ease);
    uniforms.uGain.value += ((cue.tone === "light" ? 0.6 : cue.formation === "field" ? 0.55 : 1.25) - uniforms.uGain.value) * ease;
  });

  return <mesh ref={mesh} geometry={geometry} frustumCulled={false} />;
}
