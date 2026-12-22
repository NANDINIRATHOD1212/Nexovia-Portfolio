"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Copy } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { site } from "@/content/site";

type Props = {
  sent: boolean;
  title: string;
  text: string;
  message: string;
  againLabel: string;
  onReset: (clear: boolean) => void;
};

/** Shown after submitting. If delivery failed it says so and offers two ways to send the same message. */
export function FormResult({ sent, title, text, message, againLabel, onReset }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    if (ref.current && ref.current.getBoundingClientRect().top < 80)
      ref.current.scrollIntoView({ block: "center" });
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(`Copied. Paste it into an email to ${site.email}.`);
    } catch {
      setCopied("Your browser blocked copying. Please use WhatsApp instead.");
    }
  };

  if (sent)
    return (
      <div className="form-result" ref={ref} tabIndex={-1} role="status">
        <svg className="result-tick" viewBox="0 0 80 80" aria-hidden>
          <circle cx="40" cy="40" r="40" />
          <path d="M25 41l11 11 20-23" />
        </svg>
        <h3>{title}</h3>
        <p>{text}</p>
        <button type="button" className="text-link" onClick={() => onReset(true)}>
          {againLabel}
        </button>
      </div>
    );

  return (
    <div className="form-result" ref={ref} tabIndex={-1} role="alert">
      <h3>We couldn’t send this automatically</h3>
      <p>
        Your message has not reached us yet. Nothing you typed is lost: send the same message on WhatsApp, or
        copy it into an email to {site.email}.
      </p>
      <div className="button-row">
        <WhatsAppLink className="btn btn-primary" message={message}>
          <BrandIcon name="whatsapp" className="icon" />
          Send on WhatsApp
        </WhatsAppLink>
        <button type="button" className="btn btn-secondary" onClick={copy}>
          <Copy className="icon" aria-hidden />
          Copy message
        </button>
      </div>
      <p className="note" aria-live="polite">
        {copied}
      </p>
      <button type="button" className="text-link" onClick={() => onReset(false)}>
        <ArrowLeft className="icon" aria-hidden />
        Back to the form
      </button>
    </div>
  );
}
