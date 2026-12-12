"use client";

import { useEffect, useRef } from "react";

type Note = {
  title: string;
  text: string;
};

export function FutureGuestCards({ notes }: { notes: Note[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-future-card]"),
    );
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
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

    cards.forEach((card) => {
      card.addEventListener("pointermove", onPointerMove);
      card.addEventListener("pointerleave", clearPointer);
    });

    const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)");
    const updateCenter = () => {
      if (!coarsePointer.matches) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const visibleCards = cards.filter((card) => {
          const rect = card.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < window.innerHeight;
        });
        const center = window.innerHeight / 2;
        const nearest = visibleCards.reduce<HTMLElement | null>((best, card) => {
          if (!best) return card;
          const cardCenter =
            (card.getBoundingClientRect().top +
              card.getBoundingClientRect().bottom) /
            2;
          const bestCenter =
            (best.getBoundingClientRect().top +
              best.getBoundingClientRect().bottom) /
            2;
          return Math.abs(cardCenter - center) < Math.abs(bestCenter - center)
            ? card
            : best;
        }, null);
        cards.forEach((card) => {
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
      cards.forEach((card) => {
        card.removeEventListener("pointermove", onPointerMove);
        card.removeEventListener("pointerleave", clearPointer);
      });
    };
  }, []);

  return (
    <div ref={gridRef} className="future-guest-grid mt-12 text-left">
      {notes.map((note, index) => (
        <article
          key={note.title}
          className="future-guest-frame"
          data-future-card
          data-reveal="card"
          tabIndex={0}
          style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
        >
          <div className="future-guest-card">
            <div className="future-card-spotlight" aria-hidden="true" />
            <span className="future-guest-number" aria-label={`Item ${index + 1}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-lg leading-tight text-white">{note.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/80">{note.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
