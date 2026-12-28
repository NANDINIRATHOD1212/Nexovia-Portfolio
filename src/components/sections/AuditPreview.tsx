"use client";
import { useState, type KeyboardEvent } from "react";
import { m } from "framer-motion";
import { Play } from "lucide-react";
import { SampleStore } from "@/components/sections/SampleStore";
import { auditAreas } from "@/content/audit";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Sales findings: the set shown on its own in the compact homepage version. */
const COMPACT_AREA = 2;

/**
 * Example of a review: a sample shop page beside its findings. Pointing at a finding highlights the
 * matching part of the page, and the other way round. The content is illustrative and labelled as such.
 * Compact mode shows one set of three findings without the area tabs.
 */
export function AuditPreview({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(compact ? COMPACT_AREA : 0);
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
    <div
      className={`audit ${compact ? "is-compact" : ""} ${hovered === null ? "" : "is-focused"}`}
      data-reveal
    >
      <div className="audit-bar">
        {compact ? (
          <p className="audit-title">
            Website review <span>Sample findings: {auditAreas[active].name}</span>
          </p>
        ) : (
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
        )}
        <p className="audit-label">Illustrative example, not a client result</p>
      </div>
      <div className="audit-page">
        <SampleStore findings={findings} active={hovered} onActive={setHovered} />
        {!compact && (
          <p className="audit-delivery">
            <Play className="icon" aria-hidden />
            Your review arrives as a recorded walkthrough of about 5 minutes.
          </p>
        )}
      </div>
      <div
        className="findings"
        id="audit-findings"
        {...(compact
          ? {}
          : { role: "tabpanel", "aria-labelledby": `audit-tab-${active}`, "aria-live": "polite" as const })}
      >
        <ul>
          {findings.map(({ title, where, why, fix }, index) => (
            <m.li
              key={title}
              className={hovered === index ? "is-hot" : ""}
              initial={calm ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              onHoverStart={() => setHovered(index)}
              onHoverEnd={() => setHovered(null)}
            >
              <i aria-hidden>{index + 1}</i>
              <div>
                <p className="finding-where">{where}</p>
                <h3>{title}</h3>
                <p>{why}</p>
                <p className="finding-fix">
                  <b>Suggested fix</b> {fix}
                </p>
              </div>
            </m.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
