"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStage } from "./store";

const TIERS = [
  { radius: 2.55, y: -1.98, height: 0.14 },
  { radius: 3.15, y: -2.14, height: 0.14 },
  { radius: 3.85, y: -2.3, height: 0.14 },
];

const nightBody = new THREE.Color("#0d2f55");
const dayBody = new THREE.Color("#dcebf7");
const nightEdge = new THREE.Color("#49b4ee").multiplyScalar(1.5);
const dayEdge = new THREE.Color("#2995d1");

const padVertex = /* glsl */ `
  varying vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// The top tier is a lit pad: a honeycomb that brightens under the object, with rings running outward.
const padFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColour;
  uniform float uStrength;
  varying vec2 vAt;
  float hexDistance(vec2 p) { p = abs(p); return max(dot(p, vec2(0.8660254, 0.5)), p.y); }
  void main() {
    vec2 p = vAt * 4.2;
    vec2 r = vec2(1.7320508, 1.0);
    vec2 a = mod(p.yx, r) - r * 0.5;
    vec2 b = mod(p.yx - r * 0.5, r) - r * 0.5;
    vec2 cell = dot(a, a) < dot(b, b) ? a : b;
    float gap = 0.5 - hexDistance(cell);
    float soft = fwidth(gap) + 0.002;
    float line = 1.0 - smoothstep(0.02, 0.02 + soft, gap);
    float out_ = hexDistance(vAt.xy);
    float pool = exp(-out_ * out_ * 0.75);
    float wave = fract(out_ * 0.42 - uTime * 0.14);
    float ring = smoothstep(0.7, 0.88, wave) * (1.0 - smoothstep(0.88, 1.0, wave)) * (1.0 - smoothstep(1.2, 2.2, out_));
    float light = pool * 0.3 + line * (0.07 + pool * 0.5 + ring * 0.7) + ring * 0.05;
    gl_FragColor = vec4(uColour, clamp(light * uStrength, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;

/** Three hexagonal tiers. Whatever is being talked about stands on them. */
export function Podium({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const body = useRef<THREE.MeshStandardMaterial>(null);
  const edge = useMemo(() => new THREE.MeshBasicMaterial({ color: nightEdge.clone() }), []);
  const pad = useRef<THREE.ShaderMaterial>(null);
  const padUniforms = useMemo(() => ({ uTime: { value: 0 }, uColour: { value: nightEdge.clone() }, uStrength: { value: 1 } }), []);

  const { tiers, strips } = useMemo(() => {
    const tierGeometry = TIERS.map((t) =>
      new THREE.CylinderGeometry(t.radius, t.radius + 0.03, t.height, 6).toNonIndexed().translate(0, t.y, 0),
    );
    tierGeometry.forEach((g) => g.computeVertexNormals());
    const strips = TIERS.map((t) =>
      new THREE.RingGeometry(t.radius - 0.022, t.radius + 0.004, 6, 1, Math.PI / 2)
        .rotateX(-Math.PI / 2)
        .translate(0, t.y + t.height / 2 + 0.014, 0),
    );
    return { tiers: tierGeometry, strips };
  }, []);

  useFrame((_, delta) => {
    const { cue } = useStage.getState();
    const ease = reduced ? 1 : 1 - Math.exp(-4 * Math.min(delta, 0.05));
    const light = cue.tone === "light";
    body.current?.color.lerp(light ? dayBody : nightBody, ease);
    edge.color.lerp(light ? dayEdge : nightEdge, ease);
    const u = pad.current?.uniforms;
    if (u) {
      if (!reduced) u.uTime!.value += Math.min(delta, 0.05);
      u.uColour!.value.lerp(light ? dayEdge : nightEdge, ease);
      u.uStrength!.value += ((light ? 0.6 : 1) - u.uStrength!.value) * ease;
    }
    if (group.current) {
      // The open plain has no podium: it sinks out of the way.
      const drop = cue.formation === "field" ? -3 : 0;
      group.current.position.y += (drop - group.current.position.y) * ease;
      group.current.visible = group.current.position.y > -2.8;
    }
  });

  return (
    <group ref={group}>
      {tiers.map((geometry, i) => (
        <mesh key={i} geometry={geometry}>
          {i === 0 ? (
            <meshStandardMaterial ref={body} color="#0d2f55" metalness={0.35} roughness={0.38} />
          ) : (
            <SharedMaterial source={body} />
          )}
        </mesh>
      ))}
      {strips.map((geometry, i) => (
        <mesh key={i} geometry={geometry} material={edge} />
      ))}
      <mesh position-y={TIERS[0]!.y + TIERS[0]!.height / 2 + 0.007} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[TIERS[0]!.radius, 6, Math.PI / 2]} />
        <shaderMaterial ref={pad} uniforms={padUniforms} vertexShader={padVertex} fragmentShader={padFragment} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

function SharedMaterial({ source }: { source: React.RefObject<THREE.MeshStandardMaterial | null> }) {
  const own = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(() => {
    if (own.current && source.current) own.current.color.copy(source.current.color);
  });
  return <meshStandardMaterial ref={own} color="#0d2f55" metalness={0.35} roughness={0.38} />;
}
