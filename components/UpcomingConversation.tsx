import { AnimatedHeading } from "@/components/AnimatedHeading";
import { Photo } from "@/components/Photo";
import { UpcomingCountdown } from "@/components/UpcomingCountdown";
import { UpcomingConversationGate } from "@/components/UpcomingConversationGate";
import { getHeroSnapshot } from "@/lib/hero-server";
import { getPublicImage } from "@/lib/images";

function InfoIcon({ name }: { name: "date" | "time" | "length" | "format" }) {
  const paths = {
    date: (
      <>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17" />
      </>
    ),
    time: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    length: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l-3 2" />
      </>
    ),
    format: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export async function UpcomingConversation() {
  const { state, now } = await getHeroSnapshot();
  const guest = state.kind === "upcoming" ? state.guest : undefined;

  if (!guest) return null;

  const photo = getPublicImage("guests", guest.slug);

  return (
    <UpcomingConversationGate guest={guest}>
      <section className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-label" data-reveal="text">
                Upcoming conversation
              </p>
              <AnimatedHeading
                as="h2"
                className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
              >
                The next conversation.
              </AnimatedHeading>
            </div>
            <p
              className="max-w-md text-sm leading-7 text-[#223038]/68"
              data-reveal="text"
              style={{ ["--reveal-delay" as string]: "120ms" }}
            >
              One guest at a time, with space for a real story and a thoughtful
              exchange.
            </p>
          </div>

          <div className="upcoming-frame mt-12" data-reveal="card">
            <div className="upcoming-inner">
              <div className="upcoming-photo-frame" data-reveal="photo">
                <div className="upcoming-photo-inner">
                  <Photo
                    src={photo}
                    name={guest.name}
                    sizes="(min-width: 1024px) 34vw, 90vw"
                    className="aspect-[4/5] w-full"
                  />
                  <span className="upcoming-photo-chip">Upcoming</span>
                </div>
              </div>

              <div className="upcoming-copy">
                <span className="upcoming-countdown">
                  <UpcomingCountdown guest={guest} initialNow={now} />
                </span>
                <h3 className="mt-4 text-3xl leading-[1.02] text-[#223038] sm:text-4xl">
                  {guest.name}
                </h3>
                <p className="mt-3 text-base text-[#223038]/78">
                  {guest.role}, {guest.company}
                </p>
                <p className="mt-1 text-sm text-[#223038]/70">
                  {guest.location}
                </p>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#223038]/78 sm:text-base">
                  {guest.intro}
                </p>

                <dl className="upcoming-info-grid mt-6">
                  <div className="upcoming-info-tile" style={{ "--tile-accent": "var(--accent-blue)" } as React.CSSProperties}>
                    <InfoIcon name="date" />
                    <dt>Date</dt>
                    <dd>{guest.date}</dd>
                  </div>
                  <div className="upcoming-info-tile" style={{ "--tile-accent": "var(--accent-violet)" } as React.CSSProperties}>
                    <InfoIcon name="time" />
                    <dt>Time</dt>
                    <dd>
                      <span>{guest.localTime} Kelowna</span>
                      <span>{guest.dhakaTime} Dhaka</span>
                    </dd>
                  </div>
                  <div className="upcoming-info-tile" style={{ "--tile-accent": "var(--accent-amber)" } as React.CSSProperties}>
                    <InfoIcon name="length" />
                    <dt>Length</dt>
                    <dd>{guest.duration}</dd>
                  </div>
                  <div className="upcoming-info-tile" style={{ "--tile-accent": "var(--accent-magenta)" } as React.CSSProperties}>
                    <InfoIcon name="format" />
                    <dt>Format</dt>
                    <dd>{guest.format}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#223038]/60">
                    Topics we plan to explore
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {guest.topics.map((topic, index) => (
                      <li
                        key={topic}
                        className="upcoming-topic"
                        style={{
                          "--topic-accent":
                            index % 4 === 0
                              ? "var(--accent-blue)"
                              : index % 4 === 1
                                ? "var(--accent-violet)"
                                : index % 4 === 2
                                  ? "var(--accent-amber)"
                                  : "var(--accent-magenta)",
                        } as React.CSSProperties}
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </UpcomingConversationGate>
  );
}
