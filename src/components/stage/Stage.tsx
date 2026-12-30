"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "framer-motion";
import { scroll, useStage, type FormationName, type Quality, type Side, type Tone } from "./store";

// ssr: false keeps three.js out of the page bundle; the text never waits for it.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

function detectQuality(): Quality {
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "none";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return "none";
  const small = matchMedia("(max-width: 900px)").matches;
  return small || (navigator.hardwareConcurrency ?? 8) <= 4 ? "low" : "high";
}

/** Reads which section the visitor is in from data attributes and cues the scene to match. */
function readSections() {
  const { cue, visible, setCue, setVisible } = useStage.getState();
  const middle = innerHeight * 0.55;
  let anyStage = false;
  let headerTone: string | undefined;

  for (const el of document.querySelectorAll<HTMLElement>("[data-stage]")) {
    const box = el.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) continue;
    const { stage, tone, cue: cueTone, side } = el.dataset;
    if (stage !== "solid") {
      anyStage = true;
      if (box.top <= middle && box.bottom > middle) {
        scroll.sectionProgress = Math.min(1, Math.max(0, (middle - box.top) / box.height));
        if (stage !== cue.formation || cueTone !== cue.tone || side !== cue.side) {
          setCue({ formation: stage as FormationName, tone: cueTone as Tone, side: side as Side });
        }
      }
    }
    if (box.top <= 40 && box.bottom > 40) headerTone = stage === "solid" ? tone : undefined;
  }
  if (anyStage !== visible) setVisible(anyStage);

  const root = document.documentElement;
  const tone = useStage.getState().cue.tone;
  if (root.dataset.tone !== tone) root.dataset.tone = tone;
  const header = headerTone ?? tone;
  if (root.dataset.header !== header) root.dataset.header = header;
}

class SceneBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    useStage.getState().setQuality("none");
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** The one canvas behind every page. It outlives navigation, so shapes carry over between routes. */
export function Stage() {
  const pathname = usePathname();
  const quality = useStage((s) => s.quality);
  const reduced = useReducedMotion();

  useEffect(() => useStage.getState().setQuality(detectQuality()), []);

  useEffect(() => {
    let queued = 0;
    const update = () => {
      queued ||= requestAnimationFrame(() => {
        queued = 0;
        readSections();
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true, autoRaf: true, prevent: (node) => node.closest("dialog") !== null });
    return () => lenis.destroy();
  }, [reduced, pathname]);

  return (
    <div className="stage" aria-hidden="true">
      {quality === "none" && <StillEmblem />}
      {(quality === "high" || quality === "low") && (
        <SceneBoundary>
          <Scene />
        </SceneBoundary>
      )}
    </div>
  );
}

/** Shown when there is no WebGL: the emblem's two hexagons, drawn flat. */
function StillEmblem() {
  const hexagon = (turn: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 + turn;
      return `${(100 + Math.sin(a) * 88).toFixed(1)},${(100 - Math.cos(a) * 88).toFixed(1)}`;
    }).join(" ");
  return (
    <svg className="still-emblem" viewBox="0 0 200 200" fill="none" strokeWidth="5">
      <polygon points={hexagon(0)} stroke="var(--color-brand)" />
      <polygon points={hexagon(Math.PI / 6)} stroke="var(--color-sky)" opacity="0.6" />
    </svg>
  );
}
