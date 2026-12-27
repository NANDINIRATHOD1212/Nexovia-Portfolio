"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BookingPanel } from "@/components/forms/BookingPanel";
import type { DialogName } from "@/components/forms/EnquiryContext";
import { ReviewForm } from "@/components/forms/ReviewForm";

const copy: Record<DialogName, { title: string; intro: string }> = {
  meet: {
    title: "Book a meeting",
    intro: "A free first conversation about what your business needs. Choose a time that suits you.",
  },
  review: {
    title: "Get your free app or website review",
    intro:
      "A developer spends about 30 minutes on your website or app, then records a short video covering three problems and how to fix them. No obligation to hire us.",
  },
};

export function SiteDialog({ name, onClose }: { name: DialogName; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const openedOn = useRef(pathname);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  // Close when a link inside the dialog leads to another page
  useEffect(() => {
    if (pathname !== openedOn.current) onClose();
  }, [pathname, onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
    >
      <div className="dialog-head">
        <h2 id="dialog-title">{copy[name].title}</h2>
        <p>{copy[name].intro}</p>
        <button
          type="button"
          className="close-button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X className="icon" aria-hidden />
        </button>
      </div>
      {name === "meet" ? <BookingPanel /> : <ReviewForm />}
    </dialog>
  );
}
