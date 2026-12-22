"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { Scene } from "@/components/scenes";
import { services } from "@/content/services";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Split layout: heading and animated illustration on the left, selectable services on the right. */
export function ServiceExplorer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<number | null>(0);
  const [shown, setShown] = useState(0);
  const calm = usePrefersReducedMotion();

  const toggle = (index: number) => {
    setOpen(open === index ? null : index);
    setShown(index);
  };

  return (
    <>
      <div className="sticky-column">
        {children}
        <div className="scene-frame">
          <AnimatePresence mode="popLayout" initial={false}>
            <m.div
              key={shown}
              initial={calm ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.5, ease: [0.2, 0.75, 0.2, 1] }}
            >
              <Scene name={services[shown].scene} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
      <div>
        {services.map(({ slug, title, scene, description, receives, capabilities }, index) => {
          const active = open === index;
          return (
            <div className={`offer ${active ? "is-active" : ""}`} key={slug} data-reveal>
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`service-${slug}`}
                  onClick={() => toggle(index)}
                >
                  <small aria-hidden>{String(index + 1).padStart(2, "0")}</small>
                  <span>{title}</span>
                  <Plus className="icon" aria-hidden />
                </button>
              </h3>
              <div className="collapse-panel" id={`service-${slug}`}>
                <div>
                  <div className="offer-body">
                    {shown === index && <Scene name={scene} />}
                    <p>{description}</p>
                    <p className="mt-3">
                      <b>You receive:</b> {receives}
                    </p>
                    <ul className="chips">
                      {capabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <Link className="text-link" href={`/services/${slug}`}>
                      Explore service<span className="visually-hidden">: {title}</span>{" "}
                      <ArrowRight className="icon" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
