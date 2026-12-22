"use client";
import { useEffect, useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

/** Floating shortcut. It hides beside the contact section, which has its own WhatsApp button. */
export function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <aside aria-label="Quick contact" id="whatsapp-shortcut">
      <WhatsAppLink
        id="whatsapp-button"
        className={hidden ? "off" : ""}
        label="Chat with Nexovia on WhatsApp"
      >
        <BrandIcon name="whatsapp" className="icon" />
      </WhatsAppLink>
    </aside>
  );
}
