"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { DialogButton } from "@/components/ui/DialogButton";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/content/site";
import { usePrefersReducedMotion } from "@/lib/hooks";

const ease = [0.2, 0.75, 0.2, 1] as const;
const closed = { clipPath: "circle(0px at calc(100% - 44px) 38px)" };
const opened = { clipPath: "circle(150% at calc(100% - 44px) 38px)" };

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const calm = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const button = document.getElementById("menu-button");
    const background = document.querySelectorAll<HTMLElement>(
      "#site-header, #main, footer, #whatsapp-shortcut",
    );
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    background.forEach((element) => (element.inert = true));
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>(".close-button")?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      background.forEach((element) => (element.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      button?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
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
            {navigation.map(({ label, href }, index) => (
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
              </m.div>
            ))}
          </nav>
          <div className="button-row">
            <DialogButton dialog="meet" className="btn btn-light" onOpen={onClose}>
              Book a meeting
            </DialogButton>
            <a className="btn btn-ghost" href="#contact" onClick={onClose}>
              Start a project
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
