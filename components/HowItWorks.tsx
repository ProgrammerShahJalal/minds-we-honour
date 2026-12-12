import { AnimatedHeading } from "@/components/AnimatedHeading";

const steps = [
  {
    number: "01",
    title: "We agree on a time",
    text: "We find a time that feels comfortable and easy for the guest.",
    top: "#7B4DE8",
    bottom: "#1D0B52",
    accent: "#FFD93D",
    glow: "rgba(123, 77, 232, 0.55)",
  },
  {
    number: "02",
    title: "I send the questions in advance",
    text: "You see the topics before we record, so there is nothing to guess.",
    top: "#2F6FD6",
    bottom: "#07164A",
    accent: "#4BB3FD",
    glow: "rgba(47, 111, 214, 0.55)",
  },
  {
    number: "03",
    title: "We talk for about 25 minutes on Google Meet",
    text: "A relaxed one-to-one conversation, a little shorter or longer if needed.",
    top: "#1B3F9A",
    bottom: "#00004A",
    accent: "#5BD0FF",
    glow: "rgba(91, 208, 255, 0.45)",
  },
  {
    number: "04",
    title: "Short clips are shared only after guest approval",
    text: "If a clip is edited, you review it before anything is published.",
    top: "#4FC48E",
    bottom: "#0B1F3A",
    accent: "#6FE3A8",
    glow: "rgba(79, 196, 142, 0.5)",
  },
];

function CalendarIcon() {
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
      <rect x="3.5" y="5.5" width="17" height="15" rx="3.5" />
      <path d="M8 3.5v4M16 3.5v4M3.5 10.5h17" />
      <path d="M8.5 14.5h2.5M13.5 14.5h2M8.5 17.5h2.5" />
    </svg>
  );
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

function SwirlVisual() {
  return (
    <svg
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="hiw-1-swirl"
          x1="40"
          y1="24"
          x2="300"
          y2="210"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#F3EBFF" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#C9B2FF" stopOpacity="0.6" />
          <stop offset="1" stopColor="#7B4DE8" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient
          id="hiw-1-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(236 58) rotate(90) scale(120 150)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#D9C8FF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#D9C8FF" stopOpacity="0" />
        </radialGradient>
        <filter
          id="hiw-1-soft"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter
          id="hiw-1-soft-edge"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <ellipse cx="246" cy="44" rx="122" ry="78" fill="url(#hiw-1-glow)" />
      <g transform="translate(40 -56)" filter="url(#hiw-1-soft)" opacity="0.9">
        <path
          d="M28 176 C 40 94 118 32 212 44 C 292 54 334 108 306 152 C 282 191 208 198 156 174 C 116 156 120 116 156 102 C 190 89 230 108 232 140"
          fill="none"
          stroke="url(#hiw-1-swirl)"
          strokeWidth="30"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(40 -56)" filter="url(#hiw-1-soft-edge)">
        <path
          d="M56 160 C 72 96 138 56 212 64"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M70 178 C 88 118 146 88 204 92"
          fill="none"
          stroke="#D9C8FF"
          strokeOpacity="0.35"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function BarsVisual() {
  return (
    <svg
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="hiw-2-bar"
          x1="0"
          y1="0"
          x2="0"
          y2="220"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#5B9BFF" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#5B9BFF" stopOpacity="0.42" />
          <stop offset="1" stopColor="#5B9BFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient
          id="hiw-2-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(190 44) rotate(90) scale(92 150)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8FC1FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8FC1FF" stopOpacity="0" />
        </radialGradient>
        <filter
          id="hiw-2-soft"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <ellipse cx="198" cy="34" rx="140" ry="84" fill="url(#hiw-2-glow)" />
      <g
        transform="rotate(-7 180 110) translate(72 -26)"
        filter="url(#hiw-2-soft)"
      >
        <rect x="74" y="34" width="18" height="146" rx="9" fill="url(#hiw-2-bar)" />
        <rect
          x="106"
          y="10"
          width="18"
          height="158"
          rx="9"
          fill="url(#hiw-2-bar)"
          opacity="0.92"
        />
        <rect
          x="138"
          y="44"
          width="18"
          height="128"
          rx="9"
          fill="url(#hiw-2-bar)"
          opacity="0.72"
        />
        <rect
          x="170"
          y="16"
          width="18"
          height="150"
          rx="9"
          fill="url(#hiw-2-bar)"
          opacity="0.88"
        />
        <rect
          x="202"
          y="50"
          width="18"
          height="110"
          rx="9"
          fill="url(#hiw-2-bar)"
          opacity="0.6"
        />
        <rect
          x="234"
          y="26"
          width="18"
          height="138"
          rx="9"
          fill="url(#hiw-2-bar)"
          opacity="0.48"
        />
      </g>
    </svg>
  );
}

function WaveVisual() {
  return (
    <svg
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="hiw-3-wave"
          x1="0"
          y1="70"
          x2="360"
          y2="160"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#5BD0FF" stopOpacity="0" />
          <stop offset="0.3" stopColor="#5BD0FF" stopOpacity="0.5" />
          <stop offset="0.68" stopColor="#A6ECFF" stopOpacity="0.92" />
          <stop offset="1" stopColor="#5BD0FF" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient
          id="hiw-3-fill"
          x1="0"
          y1="90"
          x2="0"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#5BD0FF" stopOpacity="0.34" />
          <stop offset="1" stopColor="#12309E" stopOpacity="0" />
        </linearGradient>
        <radialGradient
          id="hiw-3-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(196 72) rotate(90) scale(78 150)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#5BD0FF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#5BD0FF" stopOpacity="0" />
        </radialGradient>
        <filter
          id="hiw-3-soft"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter
          id="hiw-3-edge"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
      </defs>
      <ellipse cx="206" cy="48" rx="152" ry="72" fill="url(#hiw-3-glow)" />
      <g transform="translate(46 -34)">
        <path
          d="M-24 152 C 50 96 112 92 180 126 C 244 158 298 156 384 108 L 384 220 L -24 220 Z"
          fill="url(#hiw-3-fill)"
          filter="url(#hiw-3-soft)"
        />
        <path
          d="M-20 162 C 54 110 116 110 184 142 C 248 172 304 168 382 128"
          fill="none"
          stroke="#5BD0FF"
          strokeOpacity="0.38"
          strokeWidth="18"
          strokeLinecap="round"
          filter="url(#hiw-3-soft)"
        />
        <g filter="url(#hiw-3-edge)">
          <path
            d="M-20 136 C 54 82 116 84 182 116 C 246 148 298 146 382 98"
            fill="none"
            stroke="url(#hiw-3-wave)"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M-12 150 C 60 98 120 100 186 130 C 250 160 304 156 380 112"
            fill="none"
            stroke="#A6ECFF"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

function SweepVisual() {
  return (
    <svg
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="hiw-4-sweep"
          x1="0"
          y1="30"
          x2="360"
          y2="196"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8CF0BC" stopOpacity="0.72" />
          <stop offset="0.5" stopColor="#6FE3A8" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8CF0BC" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient
          id="hiw-4-edge"
          x1="0"
          y1="0"
          x2="360"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#D5FFE7" stopOpacity="1" />
          <stop offset="0.55" stopColor="#8CF0BC" stopOpacity="0.85" />
          <stop offset="1" stopColor="#8CF0BC" stopOpacity="0" />
        </linearGradient>
        <radialGradient
          id="hiw-4-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(214 64) rotate(90) scale(86 140)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8CF0BC" stopOpacity="0.45" />
          <stop offset="1" stopColor="#8CF0BC" stopOpacity="0" />
        </radialGradient>
        <filter
          id="hiw-4-soft"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter
          id="hiw-4-edge-soft"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      <ellipse cx="216" cy="44" rx="144" ry="84" fill="url(#hiw-4-glow)" />
      <g transform="translate(32 -30)">
        <path
          d="M-30 196 C 70 126 158 62 390 26 L 390 122 C 196 138 92 196 -30 224 Z"
          fill="url(#hiw-4-sweep)"
          filter="url(#hiw-4-soft)"
        />
        <path
          d="M-16 186 C 82 118 170 64 386 34"
          fill="none"
          stroke="#8CF0BC"
          strokeOpacity="0.32"
          strokeWidth="9"
          strokeLinecap="round"
          filter="url(#hiw-4-soft)"
        />
        <path
          d="M-16 180 C 82 112 168 58 384 30"
          fill="none"
          stroke="url(#hiw-4-edge)"
          strokeWidth="1.6"
          strokeLinecap="round"
          filter="url(#hiw-4-edge-soft)"
        />
      </g>
    </svg>
  );
}

const visuals = [SwirlVisual, BarsVisual, WaveVisual, SweepVisual];

export function HowItWorks() {
  return (
    <section id="format" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:items-end">
          <div>
            <p className="section-label" data-reveal="text">How it works</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
            >
              Simple, clear, and respectful.
            </AnimatedHeading>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[#223038]/76 lg:justify-self-end" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            The format is meant to feel easy from the first message to the final
            clip. Every step is clear, and the guest stays in control.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Visual = visuals[index];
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
                    ["--hiw-bottom" as string]: step.bottom,
                    ["--hiw-accent" as string]: step.accent,
                    ["--hiw-glow" as string]: step.glow,
                  }}
                >
                  <div className="hiw-visual" aria-hidden="true">
                    <Visual />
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
