"use client";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Lets visitors stop looping animation (WCAG 2.2.2). */
export function PauseMotion() {
  const [paused, setPaused] = useState(false);
  if (usePrefersReducedMotion()) return null;
  const toggle = () => {
    document.documentElement.classList.toggle("motion-paused", !paused);
    setPaused(!paused);
  };
  return (
    <button type="button" onClick={toggle}>
      {paused ? "Play animations" : "Pause animations"}
    </button>
  );
}
