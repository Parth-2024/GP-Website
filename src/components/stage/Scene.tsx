"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { Cells } from "./Cells";
import { Podium } from "./Podium";
import { Sky } from "./Sky";
import { scroll, useStage, type FormationName } from "./store";

/** How each formation is framed: turn, tilt and size. */
const FRAMING: Record<FormationName, { turn: number; tilt: number; scale: number; sway: number }> = {
  emblem: { turn: -0.35, tilt: 0.1, scale: 0.98, sway: 0.5 },
  field: { turn: 0.1, tilt: 0.3, scale: 1.25, sway: 0.12 },
  web: { turn: -0.42, tilt: 0.08, scale: 0.98, sway: 0.35 },
  automation: { turn: -0.25, tilt: 0.2, scale: 0.9, sway: 0.4 },
  ai: { turn: 0.2, tilt: 0.12, scale: 0.95, sway: 1.6 },
  cloud: { turn: 0.5, tilt: 0.42, scale: 0.98, sway: 0.9 },
  infra: { turn: 0.4, tilt: 0.42, scale: 1.02, sway: 0.9 },
  steps: { turn: -0.32, tilt: 0.24, scale: 0.92, sway: 0.25 },
  sunrise: { turn: 0, tilt: 0.05, scale: 0.86, sway: 0.15 },
};

interface RigProps {
  reduced: boolean;
  count: number;
  bevel: boolean;
}

function Rig({ reduced, count, bevel }: RigProps) {
  const group = useRef<THREE.Group>(null);
  const pointer = useMemo(() => new THREE.Vector3(), []);
  const centre = useMemo(() => new THREE.Vector2(0.65, 0.5), []);
  const mouse = useRef({ x: 0, y: 0, active: 0 });
  const invalidate = useThree((s) => s.invalidate);
  const scratch = useMemo(() => ({ ray: new THREE.Raycaster(), plane: new THREE.Plane(new THREE.Vector3(0, 0, 1)), hit: new THREE.Vector3(), ndc: new THREE.Vector2() }), []);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse.current = { x: (event.clientX / innerWidth) * 2 - 1, y: 1 - (event.clientY / innerHeight) * 2, active: 1 };
    };
    const leave = () => { mouse.current.active = 0; };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  // With reduced motion the canvas only draws when the cue changes.
  useEffect(() => useStage.subscribe(() => invalidate()), [invalidate]);

  useFrame(({ camera, viewport }, rawDelta) => {
    if (!group.current) return;
    const { cue } = useStage.getState();
    const frame = FRAMING[cue.formation];
    const portrait = viewport.aspect < 1;
    const ease = reduced ? 1 : 1 - Math.exp(-3.2 * Math.min(rawDelta, 0.05));
    const g = group.current;
    const m = reduced ? { x: 0, y: 0, active: 0 } : mouse.current;

    const wide = Math.min(viewport.width * 0.24, 2.9);
    const x = portrait || cue.formation === "field" ? 0 : cue.side === "center" ? 0 : cue.side === "left" ? -wide : wide;
    const y = cue.formation === "field" ? -0.35 : portrait ? viewport.height * 0.2 : cue.side === "center" ? -1.15 : 0.15;
    const fit = portrait ? Math.min(0.62, viewport.width / 6.9) : Math.min(1, viewport.width / 12.2);
    const scale = frame.scale * (cue.formation === "field" ? 1.25 : fit);
    const turn = frame.turn * (cue.side === "left" ? -1 : 1) + (reduced ? 0 : (scroll.sectionProgress - 0.5) * frame.sway) + m.x * 0.12;

    g.position.x += (x - g.position.x) * ease;
    g.position.y += (y - g.position.y) * ease;
    g.scale.setScalar(g.scale.x + (scale - g.scale.x) * ease);
    g.rotation.y += (turn - g.rotation.y) * ease;
    g.rotation.x += (frame.tilt - m.y * 0.05 - g.rotation.x) * ease;

    scratch.hit.copy(g.position).project(camera);
    centre.set(scratch.hit.x * 0.5 + 0.5, scratch.hit.y * 0.5 + 0.5);

    scratch.ray.setFromCamera(scratch.ndc.set(m.x, m.y), camera);
    if (scratch.ray.ray.intersectPlane(scratch.plane, scratch.hit)) {
      g.worldToLocal(scratch.hit);
      pointer.set(scratch.hit.x, scratch.hit.y, m.active);
    }
  });

  return (
    <>
      <Sky reduced={reduced} centre={centre} />
      <group ref={group} position={[2.4, 0.1, 0]} scale={0.8}>
        <Cells count={count} bevel={bevel} reduced={reduced} pointer={pointer} />
        <Podium reduced={reduced} />
      </group>
    </>
  );
}

/** Soft fill light that grows as night turns to morning. */
function Daylight({ reduced }: { reduced: boolean }) {
  const light = useRef<THREE.HemisphereLight>(null);
  useFrame((_, delta) => {
    if (!light.current) return;
    const target = useStage.getState().cue.tone === "light" ? 3 : 0.55;
    light.current.intensity += (target - light.current.intensity) * (reduced ? 1 : 1 - Math.exp(-4 * Math.min(delta, 0.05)));
  });
  return <hemisphereLight ref={light} args={["#eaf6ff", "#5f9fd0", 0.55]} />;
}

export default function Scene() {
  const quality = useStage((s) => s.quality);
  const visible = useStage((s) => s.visible);
  const reduced = useReducedMotion() ?? false;
  const high = quality === "high";
  const [dpr, setDpr] = useState(high ? 1.75 : 1.4);

  return (
    <Canvas
      flat
      dpr={dpr}
      camera={{ position: [0, 0.35, 11], fov: 34, near: 1, far: 40 }}
      frameloop={!visible ? "never" : reduced ? "demand" : "always"}
      gl={{ antialias: !high, powerPreference: "high-performance", alpha: false }}
      fallback={null}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <Daylight reduced={reduced} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-5, 1, 3]} color="#2995d1" intensity={40} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={1.6} color="#9ed6ff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#7cc8f4" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#8fcfff" position={[5, 2, 2]} rotation-y={-Math.PI / 2} scale={[4, 1.2, 1]} />
      </Environment>
      <Rig reduced={reduced} count={high ? 1760 : 950} bevel={high} />
      {high && (
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={1} luminanceSmoothing={0.2} radius={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
