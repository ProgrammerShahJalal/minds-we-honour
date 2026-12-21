import Image from "next/image";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { SilkBackground } from "@/components/SilkBackground";
import { CalendarDays } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "We agree on a time",
    text: "We find a time that feels comfortable and easy for the guest.",
    top: "#0b6b4f",
    mid: "#06231c",
    bottom: "#06231c",
    light: "#bfead8",
    bloom: "191, 234, 216",
    accent: "#e3b341",
    glow: "rgba(11, 107, 79, 0.55)",
    image: "/images/hiw-wave-emerald.jpg",
  },
  {
    number: "02",
    title: "We send the questions in advance",
    text: "You see the topics before we record, so there is nothing to guess.",
    top: "#0b6b4f",
    mid: "#0b6b4f",
    bottom: "#06231c",
    light: "#bfead8",
    bloom: "191, 234, 216",
    accent: "#2fa37c",
    glow: "rgba(11, 107, 79, 0.55)",
    image: "/images/hiw-wave-emerald.jpg",
  },
  {
    number: "03",
    title: "We talk for about 25 minutes on Google Meet",
    text: "A relaxed one-to-one conversation, a little shorter or longer if needed.",
    top: "#0b6b4f",
    mid: "#0b6b4f",
    bottom: "#06231c",
    light: "#bfead8",
    bloom: "191, 234, 216",
    accent: "#2fa37c",
    glow: "rgba(11, 107, 79, 0.5)",
    image: "/images/hiw-wave-emerald.jpg",
  },
  {
    number: "04",
    title: "Short clips are shared only after guest approval",
    text: "If a clip is edited, you review it before anything is published.",
    top: "#2fa37c",
    mid: "#0b6b4f",
    bottom: "#06231c",
    light: "#bfead8",
    bloom: "191, 234, 216",
    accent: "#e3b341",
    glow: "rgba(47, 163, 124, 0.5)",
    image: "/images/hiw-wave-emerald.jpg",
  },
];

function CalendarIcon() {
  return <CalendarDays size={22} strokeWidth={1.7} aria-hidden="true" />;
}

function ListIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h7" />
      <circle cx="4.5" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="12" r="1.15" fill="currentColor" stroke="none" />
      <path d="M4.2 17.9c0-.9.5-1.5 1.3-1.5s1.3.5 1.3 1.3c0 1.1-1.3 1.3-1.3 2.1" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2.5" y="6.5" width="13" height="11" rx="3" />
      <path d="m15.5 10.6 5-2.7v8.3l-5-2.7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.4 12.2 2.5 2.4 4.7-5" />
    </svg>
  );
}

const icons = [CalendarIcon, ListIcon, VideoIcon, CheckIcon];

export function HowItWorks() {
  return (
    <section id="format" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:items-end">
          <div>
            <p className="section-label" data-reveal="text">How it works</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 text-3xl leading-[1.05] text-[#16302a] sm:text-4xl lg:text-5xl"
            >
              Simple, clear, and respectful.
            </AnimatedHeading>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[#16302a]/76 lg:justify-self-end" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            The format is meant to feel easy from the first message to the final
            clip. Every step is clear, and the guest stays in control.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = icons[index];

            return (
              <div
                key={step.number}
                className="h-full"
                data-reveal="card"
                style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
              >
                <article
                  className="hiw-card h-full"
                  style={{
                    ["--hiw-top" as string]: step.top,
                    ["--hiw-mid" as string]: step.mid,
                    ["--hiw-bottom" as string]: step.bottom,
                    ["--hiw-bloom" as string]: step.bloom,
                    ["--hiw-accent" as string]: step.accent,
                    ["--hiw-glow" as string]: step.glow,
                  }}
                >
                  <div className="hiw-visual" aria-hidden="true">
                    <SilkBackground seed={11 + index} />
                    {/* Same silk wave on every card, recoloured per step. */}
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                  <span className="hiw-grain" aria-hidden="true" />
                  <div className="hiw-content">
                    <span className="hiw-chip">Step {step.number}</span>
                    <span className="hiw-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div className="hiw-copy">
                      <h3 className="hiw-title">{step.title}</h3>
                      <p className="hiw-text">{step.text}</p>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
