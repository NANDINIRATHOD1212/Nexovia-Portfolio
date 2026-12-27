"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/content/faq";

type Props = { items?: { question: string; answer: string }[] };

export function FaqList({ items = faqs }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list" data-reveal>
      {items.map(({ question, answer }, index) => {
        const active = open === index;
        return (
          <div className={`faq-item ${active ? "is-active" : ""}`} key={question}>
            <h3>
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`faq-${index}`}
                onClick={() => setOpen(active ? null : index)}
              >
                {question}
                <Plus className="icon" aria-hidden />
              </button>
            </h3>
            <div className="collapse-panel" id={`faq-${index}`}>
              <div>
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
