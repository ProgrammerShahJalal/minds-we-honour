import { GuestCard } from "@/components/GuestCard";
import { guests } from "@/data/guests";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { site } from "@/data/site";

function MicrophoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
    </svg>
  );
}

export function Guests() {
  return (
    <section
      id="guests"
      className="border-y border-[#223038]/8 bg-white px-5 py-18 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <div>
            <p className="section-label" data-reveal="text">Guests</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
            >
              People whose journeys are worth hearing.
            </AnimatedHeading>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[#223038]/76 lg:justify-self-end" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            Every conversation starts with curiosity and respect. This is a
            growing collection of people building, learning, and carrying lessons
            others can learn from.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {guests.map((guest, index) => (
            <div key={guest.slug} data-reveal="card" style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}>
              <GuestCard guest={guest} />
            </div>
          ))}
          {guests.length < 3 && (
            <article
              className="open-seat-card"
              data-reveal="card"
              style={{ ["--reveal-delay" as string]: `${guests.length * 80}ms` }}
            >
              <span className="open-seat-icon">
                <MicrophoneIcon />
              </span>
              <h3 className="mt-5 text-2xl leading-tight text-[#223038]">
                Your seat
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-[#223038]/76">
                Know someone with a story worth hearing?
              </p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-5 py-2.5 text-sm font-medium text-[#223038]"
              >
                Suggest a Guest
              </a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
