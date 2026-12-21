"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

const stats = site.host.stats;
const COUNT_DURATION = 1400;

const cardStyles = [
  {
    image: "/images/hiw-wave-emerald.jpg",
    bottom: "#06231c",
    glow: "rgba(11, 107, 79, 0.55)",
  },
  {
    image: "/images/hiw-wave-emerald.jpg",
    bottom: "#0b6b4f",
    glow: "rgba(11, 107, 79, 0.55)",
  },
  {
    image: "/images/hiw-wave-emerald.jpg",
    bottom: "#06231c",
    glow: "rgba(11, 107, 79, 0.5)",
  },
];

function decimalsFor(value: number) {
  return Number.isInteger(value) ? 0 : 1;
}

function formatValue(value: number, decimals: number) {
  if (value === 0) return "0";
  return decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
}

export function HostStats() {
  const gridRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;

    const setProgress = (progress: number) => {
      stats.forEach((stat, index) => {
        const element = numberRefs.current[index];
        if (!element) return;
        const value = stat.value * progress;
        element.textContent = `${formatValue(value, decimalsFor(stat.value))}${stat.suffix}`;
      });
    };

    const start = () => {
      setProgress(0);
      const begin = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - begin) / COUNT_DURATION, 1);

        if (progress >= 1) {
          stats.forEach((stat, index) => {
            const element = numberRefs.current[index];
            if (!element) return;
            element.textContent = `${formatValue(stat.value, decimalsFor(stat.value))}${stat.suffix}`;
          });
          return;
        }

        const eased = 1 - (1 - progress) ** 3;
        setProgress(eased);
        frame = window.requestAnimationFrame(tick);
      };

      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !started) {
          started = true;
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(grid);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={gridRef} className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {stats.map((stat, index) => {
        const card = cardStyles[index] ?? cardStyles[0];
        const decimals = decimalsFor(stat.value);
        const finalValue = `${formatValue(stat.value, decimals)}${stat.suffix}`;

        return (
          <article
            key={stat.label}
            className="host-stat-card"
            style={{
              ["--host-stat-image" as string]: `url(${card.image})`,
              ["--host-stat-bottom" as string]: card.bottom,
              ["--host-stat-glow" as string]: card.glow,
            }}
          >
            <div className="host-stat-body">
              <p className="host-stat-number">
                <span className="sr-only">{finalValue}</span>
                <span
                  ref={(element) => {
                    numberRefs.current[index] = element;
                  }}
                  aria-hidden="true"
                  data-host-stat-number
                >
                  {finalValue}
                </span>
              </p>
              <p className="host-stat-label">{stat.label}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
