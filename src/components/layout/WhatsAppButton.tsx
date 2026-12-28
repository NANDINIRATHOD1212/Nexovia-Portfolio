"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

/**
 * Floating shortcut. It hides beside the contact section, which has its own WhatsApp button,
 * and on phones and tablets beside a page's form, where it would cover the choices.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [besideForm, setBesideForm] = useState(false);

  useEffect(() => {
    const watch = (element: Element | null, update: (visible: boolean) => void) => {
      if (!element) return;
      const observer = new IntersectionObserver(([entry]) => update(entry.isIntersecting), {
        rootMargin: "0px 0px -20% 0px",
      });
      observer.observe(element);
      return () => {
        observer.disconnect();
        update(false);
      };
    };
    const stops = [
      watch(document.getElementById("contact"), setHidden),
      watch(document.querySelector(".panel"), setBesideForm),
    ];
    return () => stops.forEach((stop) => stop?.());
  }, [pathname]);

  return (
    <aside aria-label="Quick contact" id="whatsapp-shortcut">
      <WhatsAppLink
        id="whatsapp-button"
        className={hidden ? "off" : besideForm ? "off-small" : ""}
        label="Chat with Nexovia on WhatsApp"
      >
        <BrandIcon name="whatsapp" className="icon" />
      </WhatsAppLink>
    </aside>
  );
}
