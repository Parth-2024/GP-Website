"use client";

import { useEffect, useState } from "react";
import { useStage } from "@/components/stage/store";
import { disableSound, enableSound, play, startHum } from "@/lib/sound";
import { cn } from "@/lib/utils";

/** Off by default. When on: a tick on controls and a whoosh as the scene changes shape. */
export function SoundToggle({ className }: { className?: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!on) return;
    let last = 0;
    const over = (e: PointerEvent) => {
      const control = (e.target as Element).closest?.("a, button, summary");
      if (e.pointerType !== "mouse" || !control || control.contains(e.relatedTarget as Node | null)) return;
      if (e.timeStamp - last < 80) return;
      last = e.timeStamp;
      play("hover");
    };
    const click = (e: MouseEvent) => {
      if ((e.target as Element).closest?.("a, button, summary")) play("click");
    };
    const hidden = () => {
      if (document.hidden) void disableSound();
      else void enableSound().then(startHum);
    };
    const unsubscribe = useStage.subscribe((state, before) => {
      if (state.cue.formation !== before.cue.formation) play("whoosh");
    });
    document.addEventListener("pointerover", over);
    document.addEventListener("click", click);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      unsubscribe();
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", click);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [on]);

  const toggle = async () => {
    if (on) await disableSound();
    else {
      await enableSound();
      startHum();
    }
    setOn(!on);
  };

  return (
    <button type="button" aria-pressed={on} aria-label="Sound" title={on ? "Turn sound off" : "Turn sound on"} onClick={toggle} className={cn("glass cut size-12 place-items-center", className)}>
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 7.5v5h3l4 3.5V4L6 7.5H3Z" />
        {on ? <path d="M13 7a4 4 0 0 1 0 6M15 4.5a7.5 7.5 0 0 1 0 11" /> : <path d="m13 8 4 4m0-4-4 4" />}
      </svg>
    </button>
  );
}
