"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/content/faq";

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {faqs.map(({ question, answer }, index) => {
        const active = open === index;
        return (
          <div className={`faq-item ${active ? "is-active" : ""}`} key={question} data-reveal>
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
