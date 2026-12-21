"use client";

import { useEffect, useState } from "react";
import type { Guest } from "@/data/guests";
import { SilkBackground } from "@/components/SilkBackground";
import { getCountdownParts } from "@/lib/hero";

type HeroCountdownProps = {
  guest: Guest;
  initialNow: number;
};

const pad = (value: number) => String(value).padStart(2, "0");

export function HeroCountdown({ guest, initialNow }: HeroCountdownProps) {
  const [now, setNow] = useState(initialNow);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  const parts = getCountdownParts(guest, now);
  if (!parts) return null;

  const units = [
    { value: pad(parts.days), label: parts.days === 1 ? "Day" : "Days" },
    { value: pad(parts.hours), label: parts.hours === 1 ? "Hour" : "Hours" },
    {
      value: pad(parts.minutes),
      label: parts.minutes === 1 ? "Minute" : "Minutes",
    },
    {
      value: pad(parts.seconds),
      label: parts.seconds === 1 ? "Second" : "Seconds",
    },
  ];

  return (
    <div
      className="hero-countdown"
      data-reveal="text"
      style={{ ["--reveal-delay" as string]: "960ms" }}
      aria-label={`Countdown to the conversation with ${guest.name} on ${guest.date}, ${guest.time}`}
    >
      <SilkBackground seed={2} />
      <p className="hero-countdown-label">
        <span className="hero-chip-dot" aria-hidden="true" />
        Next conversation with {guest.name}
      </p>
      {parts.happeningNow ? (
        <p className="hero-countdown-live">Happening now</p>
      ) : (
        <div className="hero-countdown-units" aria-hidden="true">
          {units.map((unit) => (
            <div key={unit.label} className="hero-countdown-unit">
              <span className="hero-countdown-value">{unit.value}</span>
              <span className="hero-countdown-unit-label">{unit.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
