"use client";

import { useState } from "react";
import type { Faq } from "@/lib/data";
import { ChevronDown } from "./icons";

export function FaqSection({ faqs, title = "Frequently asked questions" }: { faqs: Faq[]; title?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {faqs.map((f, i) => {
        const isOpen = openIndex === i;
        return (
          <div className={`faq-item ${isOpen ? "open" : ""}`} key={f.q}>
            <button
              className="faq-question"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span>{f.q}</span>
              <ChevronDown size={20} className="faq-chevron" />
            </button>
            <div className="faq-answer" aria-hidden={!isOpen}>
              <p>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
