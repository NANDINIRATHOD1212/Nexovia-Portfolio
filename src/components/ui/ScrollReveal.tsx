"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { inView } from "framer-motion/dom";
import { animate } from "framer-motion/dom/mini";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Adds a short rise-and-fade to elements marked data-reveal as they scroll into view.
 * Content is visible by default, so nothing is hidden from search engines or if scripts fail.
 */
export function ScrollReveal() {
  const pathname = usePathname();
  const calm = usePrefersReducedMotion();

  useEffect(() => {
    if (calm) return;
    const belowFold = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const stops = belowFold.map((element) => {
      const index = element.parentElement ? [...element.parentElement.children].indexOf(element) : 0;
      const delay = Math.min(index, 5) * 0.065;
      return inView(element, () => {
        element.style.opacity = "0";
        const controls = animate(
          element,
          { opacity: [0, 1], transform: ["translateY(34px)", "translateY(0px)"] },
          { duration: 0.8, delay, ease: [0.2, 0.75, 0.2, 1] },
        );
        void controls.then(() => {
          element.style.opacity = "";
          element.style.transform = "";
        });
      });
    });
    return () => stops.forEach((stop) => stop());
  }, [pathname, calm]);

  return null;
}
