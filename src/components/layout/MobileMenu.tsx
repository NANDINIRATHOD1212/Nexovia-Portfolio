"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { DialogButton } from "@/components/ui/DialogButton";
import { Logo } from "@/components/ui/Logo";
import type { ServiceMenu } from "@/content/services";
import { menu } from "@/content/site";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Matches the width in header.css where the full navigation appears */
const desktop = "(min-width: 981px)";
const ease = [0.2, 0.75, 0.2, 1] as const;
const closed = { clipPath: "circle(0px at calc(100% - 44px) 38px)" };
const opened = { clipPath: "circle(150% at calc(100% - 44px) 38px)" };

type Props = { open: boolean; services: ServiceMenu; onClose: () => void };

export function MobileMenu({ open, services, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const calm = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const button = document.getElementById("menu-button");
    const background = document.querySelectorAll<HTMLElement>(
      "#site-header, #main, footer, #whatsapp-shortcut",
    );
    const wide = window.matchMedia(desktop);
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    background.forEach((element) => (element.inert = true));
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>(".close-button")?.focus();
    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onClose);
    return () => {
      background.forEach((element) => (element.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onClose);
      button?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="backdrop"
          className="menu-backdrop"
          aria-hidden
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: calm ? 0 : 0.3 }}
        />
      )}
      {open && (
        <m.div
          key="menu"
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={closed}
          animate={opened}
          exit={closed}
          transition={{ duration: calm ? 0 : 0.6, ease }}
        >
          <div>
            <Logo inverted onClick={onClose} />
            <button type="button" className="close-button" aria-label="Close menu" onClick={onClose}>
              <X className="icon" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile">
            {menu.map(({ label, href }, index) => (
              <m.div
                key={label}
                initial={calm ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 + index * 0.045, ease }}
              >
                <Link href={href} onClick={onClose}>
                  {label}
                  <ArrowUpRight className="icon" aria-hidden />
                </Link>
                {href === "/services" && (
                  <ul>
                    {services.map(({ id, name }) => (
                      <li key={id}>
                        <Link href={`/services#${id}`} onClick={onClose}>
                          {name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </m.div>
            ))}
          </nav>
          <div className="button-row">
            <DialogButton dialog="review" className="btn btn-primary" onOpen={onClose}>
              Get your free review
            </DialogButton>
            <a className="btn btn-ghost" href="#contact" onClick={onClose}>
              Discuss your project
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
