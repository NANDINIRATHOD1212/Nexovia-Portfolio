"use client";
import { useState, type KeyboardEvent } from "react";
import { m } from "framer-motion";
import { Play, ShoppingBag } from "lucide-react";
import { auditAreas } from "@/content/audit";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Interactive example of a review. The content is illustrative and labelled as such. */
export function AuditPreview() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const calm = usePrefersReducedMotion();
  const { findings } = auditAreas[active];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = (active + step + auditAreas.length) % auditAreas.length;
    setActive(next);
    document.getElementById(`audit-tab-${next}`)?.focus();
  };

  return (
    <div className="audit" data-reveal>
      <div className="audit-bar">
        <div role="tablist" aria-label="Review areas" className="contents" onKeyDown={onKeyDown}>
          {auditAreas.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`audit-tab-${index}`}
              className="audit-tab"
              aria-selected={index === active}
              aria-controls="audit-findings"
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              {name}
            </button>
          ))}
        </div>
        <p>Illustrative example, not a client result</p>
      </div>
      <div className="audit-mock" aria-hidden="true">
        <div className="mock-page">
          <div className="mock-address">
            <i></i>
            <i></i>
            <i></i>
            <span>yourstore.example</span>
          </div>
          <div className="mock-body">
            <div className="mock-nav">
              <s></s>
              <s></s>
              <s></s>
              <s></s>
            </div>
            <div className="mock-copy">
              <s></s>
              <s></s>
              <s></s>
              <s></s>
              <s></s>
            </div>
            <div className="mock-image">
              <ShoppingBag className="icon" aria-hidden />
            </div>
            <div className="mock-scan"></div>
          </div>
          {findings.map(({ x, y }, index) => (
            <b
              key={index}
              className={`audit-pin ${hovered === index ? "is-hot" : ""}`}
              style={{ left: `${x}%`, top: `${12 + y * 0.86}%` }}
            >
              {index + 1}
            </b>
          ))}
        </div>
        <div className="recording">
          <span className="recording-play">
            <Play className="icon" aria-hidden />
          </span>
          Your recorded review<u></u>about 5 min
        </div>
      </div>
      <div
        className="findings"
        role="tabpanel"
        id="audit-findings"
        aria-labelledby={`audit-tab-${active}`}
        aria-live="polite"
      >
        <ul>
          {findings.map(({ title, fix }, index) => (
            <m.li
              key={title}
              initial={calm ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              onHoverStart={() => setHovered(index)}
              onHoverEnd={() => setHovered(null)}
            >
              <i aria-hidden>{index + 1}</i>
              <div>
                <h3>{title}</h3>
                <p>
                  <b>Suggested fix:</b> {fix}
                </p>
              </div>
            </m.li>
          ))}
        </ul>
        <p className="note">Illustrative example of what a review covers. Not a real client audit.</p>
      </div>
    </div>
  );
}
