import { create } from "zustand";

export type FormationName =
  | "emblem"
  | "field"
  | "web"
  | "automation"
  | "ai"
  | "cloud"
  | "infra"
  | "steps"
  | "sunrise";

export type Tone = "dark" | "light";
export type Side = "left" | "right" | "center";
export type Quality = "pending" | "none" | "low" | "high";

export interface Cue {
  formation: FormationName;
  tone: Tone;
  side: Side;
}

interface StageState {
  cue: Cue;
  /** False while opaque sections cover the canvas, so it can stop drawing. */
  visible: boolean;
  /** Which of the five process steps is lit, or -1 for all of them. */
  focus: number;
  quality: Quality;
  setCue: (cue: Cue) => void;
  setVisible: (visible: boolean) => void;
  setFocus: (focus: number) => void;
  setQuality: (quality: Quality) => void;
}

export const useStage = create<StageState>()((set) => ({
  cue: { formation: "emblem", tone: "dark", side: "right" },
  visible: true,
  focus: -1,
  quality: "pending",
  setCue: (cue) => set({ cue }),
  setVisible: (visible) => set({ visible }),
  setFocus: (focus) => set({ focus }),
  setQuality: (quality) => set({ quality }),
}));

/** Per-frame scroll values. Plain object: nothing re-renders when it changes. */
export const scroll = { y: 0, velocity: 0, sectionProgress: 0 };
