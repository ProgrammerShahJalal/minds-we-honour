import { AnimatedHeading } from "@/components/AnimatedHeading";
import { Photo } from "@/components/Photo";
import { UpcomingCountdown } from "@/components/UpcomingCountdown";
import { UpcomingConversationGate } from "@/components/UpcomingConversationGate";
import { CrownIcon } from "@/components/CrownIcon";
import { getHeroSnapshot } from "@/lib/hero-server";
import { getPublicImage } from "@/lib/images";
import { CalendarDays, Clock3, Timer, Video } from "lucide-react";

const infoIcons = {
  date: CalendarDays,
  time: Clock3,
  length: Timer,
  format: Video,
};

function InfoIcon({ name }: { name: keyof typeof infoIcons }) {
  const Icon = infoIcons[name];
  return <Icon size={20} strokeWidth={1.7} aria-hidden="true" />;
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
                  <span className="upcoming-chip-group">
                    <span className="upcoming-photo-chip">Upcoming</span>
                    <span className="upcoming-crown-badge">
                      <CrownIcon size={28} />
                    </span>
                  </span>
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
                  <div className="upcoming-info-tile">
                    <InfoIcon name="date" />
                    <dt>Date</dt>
                    <dd>{guest.date}</dd>
                  </div>
                  <div className="upcoming-info-tile">
                    <InfoIcon name="time" />
                    <dt>Time</dt>
                    <dd>
                      <span>{guest.localTime} Kelowna</span>
                      <span>{guest.dhakaTime} Dhaka</span>
                    </dd>
                  </div>
                  <div className="upcoming-info-tile">
                    <InfoIcon name="length" />
                    <dt>Length</dt>
                    <dd>{guest.duration}</dd>
                  </div>
                  <div className="upcoming-info-tile">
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
