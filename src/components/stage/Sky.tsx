"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStage } from "./store";

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

// Night to morning. The page's own background uses the same end colours.
const fragment = /* glsl */ `
  uniform float uDay;
  uniform float uAspect;
  uniform vec2 uCentre;
  varying vec2 vUv;
  float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 d = (vUv - uCentre) * vec2(uAspect, 1.0);
    float halo = exp(-dot(d, d) * 3.2);
    float floorGlow = exp(-pow((vUv.y - 0.16) * 4.2, 2.0)) * exp(-d.x * d.x * 0.9);
    vec3 night = vec3(0.020, 0.075, 0.150);
    night += vec3(0.020, 0.130, 0.250) * halo + vec3(0.010, 0.100, 0.190) * floorGlow;
    vec3 day = mix(vec3(0.835, 0.918, 0.973), vec3(0.949, 0.975, 0.992), smoothstep(0.0, 0.85, vUv.y));
    day = mix(day, vec3(1.0), halo * 0.75);
    vec3 colour = mix(night, day, uDay) + (grain(gl_FragCoord.xy) - 0.5) / 160.0;
    // Values above are display colours; convert to the linear space the renderer works in.
    gl_FragColor = vec4(pow(colour, vec3(2.2)), 1.0);
    #include <colorspace_fragment>
  }
`;

export function Sky({ reduced, centre }: { reduced: boolean; centre: THREE.Vector2 }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uDay: { value: 0 }, uAspect: { value: 1 }, uCentre: { value: new THREE.Vector2(0.5, 0.5) } }),
    [],
  );
  useFrame(({ size }, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;
    const day = useStage.getState().cue.tone === "light" ? 1 : 0;
    const ease = reduced ? 1 : 1 - Math.exp(-4 * Math.min(delta, 0.05));
    u.uDay!.value += (day - u.uDay!.value) * ease;
    u.uAspect!.value = size.width / size.height;
    u.uCentre!.value.copy(centre);
  });
  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
