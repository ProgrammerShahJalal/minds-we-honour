"use client";

import { useState } from "react";
import { faq } from "@/data/faq";

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="faq-card">
      {faq.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const number = String(index + 1).padStart(2, "0");
        const buttonId = `faq-question-${index + 1}`;
        const answerId = `faq-answer-${index + 1}`;

        return (
          <div
            key={question}
            className={`faq-row${isOpen ? " is-open" : ""}`}
          >
            <button
              id={buttonId}
              type="button"
              className="faq-question cursor-pointer"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span className="faq-number" aria-hidden="true">
                {number}
              </span>
              <span className="faq-question-text">{question}</span>
              <span className="faq-toggle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14"
                    stroke="#16302a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    className="faq-icon-vertical"
                    d="M12 5v14"
                    stroke="#16302a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>
            <div
              id={answerId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="faq-answer-grid"
            >
              <div className="faq-answer-clip">
                <p className="faq-answer">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
