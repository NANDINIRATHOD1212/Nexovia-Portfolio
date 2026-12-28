"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { ServiceMenu } from "@/content/services";

/**
 * Every service, one step from the header. A mouse opens it by pointing at "Services"; keyboards and
 * touch screens use the arrow button. The word "Services" itself is always a normal link.
 */
export function ServicesMenu({ menu }: { menu: ServiceMenu }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [shownOn, setShownOn] = useState(pathname);

  // Close after going to another page
  if (shownOn !== pathname) {
    setShownOn(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const item = button.current?.parentElement;
    if (!item) return;
    let timer = 0;
    const later = (value: boolean, delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setOpen(value), delay);
    };
    const onEnter = (event: PointerEvent) => event.pointerType === "mouse" && later(true, 120);
    const onLeave = (event: PointerEvent) => event.pointerType === "mouse" && later(false, 200);
    const onFocusOut = (event: FocusEvent) => {
      if (event.relatedTarget && !item.contains(event.relatedTarget as Node)) setOpen(false);
    };
    item.addEventListener("pointerenter", onEnter);
    item.addEventListener("pointerleave", onLeave);
    item.addEventListener("focusout", onFocusOut);
    return () => {
      window.clearTimeout(timer);
      item.removeEventListener("pointerenter", onEnter);
      item.removeEventListener("pointerleave", onLeave);
      item.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (button.current?.parentElement?.contains(document.activeElement)) button.current.focus();
      setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!button.current?.parentElement?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="services-toggle"
        aria-label="Show all services"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen(!open)}
      >
        <ChevronDown className="icon" aria-hidden />
      </button>
      <div id="services-menu" className={open ? "is-open" : ""}>
        <div className="services-columns">
          {menu.map(({ id, name, services }) => (
            <div key={id} className={`services-${id}`}>
              <p>
                <Link href={`/services#${id}`} prefetch={false} onClick={close}>
                  {name}
                </Link>
              </p>
              <ul>
                {services.map(({ slug, title }) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} prefetch={false} onClick={close}>
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link className="services-all" href="/services" prefetch={false} onClick={close}>
          Compare all services <ArrowRight className="icon" aria-hidden />
        </Link>
      </div>
    </>
  );
}
