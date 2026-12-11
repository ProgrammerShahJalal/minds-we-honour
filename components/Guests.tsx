import { GuestCard } from "@/components/GuestCard";
import { guests } from "@/data/guests";
import { AnimatedHeading } from "@/components/AnimatedHeading";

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

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {guests.map((guest, index) => (
            <div key={guest.slug} data-reveal="card" style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}>
              <GuestCard guest={guest} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
