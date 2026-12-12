"use client";

import { useEffect, useRef } from "react";

type DarkGlowCardsProps = {
  cards: { title: string; text: string }[];
  palette: "future" | "series";
};

export function DarkGlowCards({ cards, palette }: DarkGlowCardsProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const elements = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-dark-glow-card]"),
    );
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || reduceMotion.matches) return;
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };
    const clearPointer = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      card.style.removeProperty("--spot-x");
      card.style.removeProperty("--spot-y");
    };

    elements.forEach((card) => {
      card.addEventListener("pointermove", onPointerMove);
      card.addEventListener("pointerleave", clearPointer);
    });

    const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)");
    let frame = 0;
    const updateCenter = () => {
      if (!coarsePointer.matches) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const visibleCards = elements.filter((card) => {
          const rect = card.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < window.innerHeight;
        });
        const center = window.innerHeight / 2;
        const nearest = visibleCards.reduce<HTMLElement | null>((best, card) => {
          if (!best) return card;
          const rect = card.getBoundingClientRect();
          const bestRect = best.getBoundingClientRect();
          const cardCenter = (rect.top + rect.bottom) / 2;
          const bestCenter = (bestRect.top + bestRect.bottom) / 2;
          return Math.abs(cardCenter - center) < Math.abs(bestCenter - center)
            ? card
            : best;
        }, null);
        elements.forEach((card) => {
          card.classList.toggle("is-center", card === nearest);
        });
      });
    };

    updateCenter();
    window.addEventListener("scroll", updateCenter, { passive: true });
    window.addEventListener("resize", updateCenter);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateCenter);
      window.removeEventListener("resize", updateCenter);
      elements.forEach((card) => {
        card.removeEventListener("pointermove", onPointerMove);
        card.removeEventListener("pointerleave", clearPointer);
      });
    };
  }, []);

  return (
    <div ref={gridRef} className="dark-glow-grid mt-12 text-left">
      {cards.map((card, index) => (
        <article
          key={card.title}
          className={`dark-glow-frame dark-glow-frame--${palette}`}
          data-dark-glow-card
          data-reveal="card"
          tabIndex={0}
          style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
        >
          <div className="dark-glow-card">
            <div className="dark-glow-spotlight" aria-hidden="true" />
            <span className="dark-glow-number" aria-label={`Item ${index + 1}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="dark-glow-title">{card.title}</h3>
            <p className="dark-glow-text">{card.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
