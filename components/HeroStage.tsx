"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Photo } from "@/components/Photo";
import type { Guest } from "@/data/guests";
import {
  getCityFromLocation,
  getCountdownLabel,
  getEffectiveStatus,
  getHeroState,
  type HeroState,
} from "@/lib/hero";

const CARD_PHOTO_SIZES =
  "(min-width: 1024px) 21vw, (min-width: 640px) 36vw, 42vw";

type HeroStageProps = {
  initialState: HeroState;
  initialNow: number;
  guests: Guest[];
  host: {
    name: string;
    city: string;
    localTime: string;
  };
  hostPhoto: string | null;
  guestPhotos: Record<string, string | null>;
};

type TiltCardProps = {
  className?: string;
  children: ReactNode;
};

function TiltCard({ className, children }: TiltCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        element.style.setProperty("--hero-tilt-y", `${x * 6}deg`);
        element.style.setProperty("--hero-tilt-x", `${-y * 6}deg`);
        element.dataset.tilting = "true";
      });
    };

    const onPointerLeave = () => {
      window.cancelAnimationFrame(frame);
      element.style.setProperty("--hero-tilt-y", "0deg");
      element.style.setProperty("--hero-tilt-x", "0deg");
      delete element.dataset.tilting;
    };

    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      element.style.removeProperty("--hero-tilt-y");
      element.style.removeProperty("--hero-tilt-x");
      delete element.dataset.tilting;
    };
  }, []);

  return (
    <article ref={ref as never} className={className}>
      {children}
    </article>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 7.5V12l3 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="9"
        y="3"
        width="6"
        height="11"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 18v3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 21h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9 7.5v9l7-4.5-7-4.5Z" fill="currentColor" />
    </svg>
  );
}

function CityClock({
  city,
  time,
  open = false,
}: {
  city: string;
  time: string;
  open?: boolean;
}) {
  return (
    <div className={`hero-city-clock${open ? " hero-city-clock-open" : ""}`}>
      <ClockIcon />
      <span className="hero-clock-city">{city}</span>
      <span className="hero-clock-time">{time}</span>
    </div>
  );
}

export function HeroStage({
  initialState,
  initialNow,
  guests,
  host,
  hostPhoto,
  guestPhotos,
}: HeroStageProps) {
  const [state, setState] = useState<HeroState>(initialState);
  const [now, setNow] = useState(initialNow);
  const [inView, setInView] = useState(true);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tick = () => {
      const current = Date.now();
      setNow(current);
      setState(getHeroState(current, guests));
    };

    tick();
    const interval = window.setInterval(tick, 60_000);

    return () => window.clearInterval(interval);
  }, [guests]);

  useEffect(() => {
    const element = stageRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.05 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const guest = state.kind === "invitation" ? null : state.guest;
  const guestCity = guest ? getCityFromLocation(guest.location) : null;
  const guestPhoto = guest ? (guestPhotos[guest.slug] ?? null) : null;
  const countdown =
    state.kind === "upcoming" ? getCountdownLabel(state.guest, now) : null;
  const chipValue =
    state.kind === "upcoming"
      ? countdown
      : state.kind === "latest"
        ? getEffectiveStatus(state.guest, now)
        : "One seat open";
  const chipLabel =
    state.kind === "upcoming"
      ? "Upcoming conversation"
      : state.kind === "latest"
        ? "Latest conversation"
        : "Open invitation";

  return (
    <div className="hero-stage-column">
      <div
        ref={stageRef}
        className="hero-stage"
        data-inview={inView ? "true" : "false"}
      >
        <div className="hero-stage-top">
          <div className="hero-stage-chip">
            <span className="hero-stage-chip-label">
              <span
                className={`hero-chip-dot${
                  state.kind === "latest" ? " hero-chip-dot-muted" : ""
                }${state.kind === "invitation" ? " hero-chip-dot-open" : ""}`}
                aria-hidden="true"
              />
              {chipLabel}
            </span>
            {chipValue ? (
              <span className="hero-stage-chip-value">{chipValue}</span>
            ) : null}
          </div>
        </div>

        <div className="hero-cards">
          <div className="hero-card-slot hero-card-slot-host">
            <TiltCard className="hero-card hero-card-host">
              <Photo
                src={hostPhoto}
                name={host.name}
                sizes={CARD_PHOTO_SIZES}
                className="hero-card-photo"
                preload
              />
              <div className="hero-card-chip">
                <p className="hero-card-kicker">Host</p>
                <p className="hero-card-name">{host.name}</p>
                <p className="hero-card-meta">
                  <span>{host.city}</span>
                  <span aria-hidden="true">·</span>
                  <span>{host.localTime}</span>
                </p>
              </div>
            </TiltCard>
          </div>

          <div className="hero-wave" aria-hidden="true">
            <svg
              viewBox="0 0 24 260"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                className="hero-wave-line"
                d="M12 6 C 4 28, 20 50, 12 72 C 4 94, 20 116, 12 138 C 4 160, 20 182, 12 204 C 4 226, 20 248, 12 254"
                pathLength="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="hero-card-slot hero-card-slot-guest">
            {guest ? (
              <TiltCard className="hero-card hero-card-guest">
                <span className="hero-card-sheen" aria-hidden="true" />
                <Photo
                  src={guestPhoto}
                  name={guest.name}
                  sizes={CARD_PHOTO_SIZES}
                  className="hero-card-photo"
                  preload
                />
                <div className="hero-card-chip">
                  <p className="hero-card-kicker">
                    {state.kind === "latest" ? "Latest guest" : "Upcoming guest"}
                  </p>
                  <p className="hero-card-name">{guest.name}</p>
                  <p className="hero-card-meta">
                    <span>{guestCity}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guest.localTime}</span>
                  </p>
                </div>
              </TiltCard>
            ) : (
              <TiltCard className="hero-card hero-empty-seat">
                <div className="hero-empty-seat-inner">
                  <span className="hero-empty-seat-icon">
                    <MicIcon />
                  </span>
                  <p className="hero-empty-seat-title">Your seat</p>
                  <p className="hero-empty-seat-copy">
                    A conversation waiting to happen.
                  </p>
                </div>
              </TiltCard>
            )}
          </div>
        </div>

        {state.kind === "invitation" ? (
          <div className="hero-stage-details hero-stage-invite">
            <p className="hero-invite-question">Who should I talk to next?</p>
            <p className="hero-invite-copy">
              If someone comes to mind, I would love to hear from you.
            </p>
          </div>
        ) : (
          <div className="hero-stage-details">
            <div className="hero-detail-main">
              <p className="hero-detail-role">
                {state.guest.role}, {state.guest.company}
              </p>
              <p className="hero-detail-location">{state.guest.location}</p>
            </div>
            <div className="hero-detail-time">
              <p className="hero-detail-date">{state.guest.date}</p>
              <p className="hero-detail-clock">{state.guest.time}</p>
              {state.kind === "latest" && state.guest.clipUrl ? (
                <a
                  className="hero-clip-link"
                  href={state.guest.clipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayIcon />
                  <span>Watch clip</span>
                </a>
              ) : null}
            </div>
          </div>
        )}
      </div>

      <div
        className="hero-city-clocks"
        data-reveal="text"
        style={{ ["--reveal-delay" as string]: "520ms" }}
      >
        <CityClock city={host.city} time={host.localTime} />
        {guest && guestCity ? (
          <CityClock city={guestCity} time={guest.localTime} />
        ) : (
          <CityClock city="Your city" time="An open seat" open />
        )}
      </div>
    </div>
  );
}
