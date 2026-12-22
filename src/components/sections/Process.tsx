"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { processStages } from "@/content/process";
import { usePrefersReducedMotion } from "@/lib/hooks";

const LINE_PROGRESS = [0.05, 0.3, 0.55, 1];

/** Timeline that fills in as it scrolls into view. Pointing at a stage moves the marker. */
export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const visible = useInView(list, { once: true, amount: 0.5 });
  const calm = usePrefersReducedMotion();
  const [stage, setStage] = useState(0);
  const current = calm ? processStages.length - 1 : stage;

  useEffect(() => {
    if (!visible) return;
    const timers = [1, 2, 3].map((index) => setTimeout(() => setStage(index), index * 650));
    return () => timers.forEach(clearTimeout);
  }, [visible]);

  return (
    <section id="process" className="band tint">
      <h2 data-reveal>From first conversation to launch.</h2>
      <ol className="timeline" ref={list} style={{ "--p": LINE_PROGRESS[current] } as React.CSSProperties}>
        {processStages.map(({ title, description, output }, index) => (
          <li
            key={title}
            className={`${index <= current ? "is-complete" : ""} ${index === current ? "is-current" : ""}`}
            onMouseEnter={() => setStage(index)}
          >
            <b aria-hidden>0{index + 1}</b>
            <h3>{title}</h3>
            <p>{description}</p>
            <dl>
              <dt>You receive</dt>
              <dd>{output}</dd>
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}
