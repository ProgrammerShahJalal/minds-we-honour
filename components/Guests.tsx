import { GuestCard } from "@/components/GuestCard";
import { guests } from "@/data/guests";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { site } from "@/data/site";
import { CrownIcon } from "@/components/CrownIcon";
import { MagneticLink } from "@/components/MagneticLink";
import { SilkBackground } from "@/components/SilkBackground";

export function Guests() {
  const showSeat = guests.length < 3;
  const totalCards = guests.length + Number(showSeat);

  return (
    <section
      id="guests"
      className="border-y border-[#06231c]/8 bg-white px-5 py-18 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <div>
            <p className="section-label" data-reveal="text">Guests</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 text-3xl leading-[1.05] text-[#16302a] sm:text-4xl lg:text-5xl"
            >
              People whose journeys are worth hearing.
            </AnimatedHeading>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[#16302a]/76 lg:justify-self-end" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            Every conversation starts with curiosity and respect. This is a
            growing collection of people building, learning, and carrying lessons
            others can learn from.
          </p>
        </div>

        <div
          className={`guest-grid mt-12${totalCards > 2 ? " guest-grid--wide" : ""}`}
        >
          {guests.map((guest, index) => (
            <div key={guest.slug} data-reveal="card" style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}>
              <GuestCard guest={guest} />
            </div>
          ))}
          {showSeat && (
            <article
              className="open-seat-card"
              data-reveal="card"
              style={{ ["--reveal-delay" as string]: `${guests.length * 80}ms` }}
            >
              <SilkBackground seed={4} />
              <div className="open-seat-content">
                <span className="open-seat-emblem">
                <span className="open-seat-crown">
                  <CrownIcon size={72} />
                </span>
                </span>
                <h3 className="open-seat-title">Your seat</h3>
                <p className="open-seat-description">
                Know someone with a story worth hearing?
                </p>
                <MagneticLink
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="orbit-button orbit-button--premium orbit-button--light mt-6 inline-block"
                >
                <span className="orbit-button-label px-5 text-base">
                  Suggest a Guest
                </span>
                </MagneticLink>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
