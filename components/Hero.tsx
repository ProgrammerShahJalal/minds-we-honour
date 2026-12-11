import { Photo } from "@/components/Photo";
import { getPublicImage } from "@/lib/images";
import { site } from "@/data/site";
import { getUpcomingGuest } from "@/data/guests";

export function Hero() {
  const guest = getUpcomingGuest();
  const hostPhoto = getPublicImage("host", site.host.photoSlug);
  const guestPhoto = guest ? getPublicImage("guests", guest.slug) : null;

  return (
    <section className="overflow-hidden px-5 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
        <div className="max-w-2xl">
          <p className="section-label" data-reveal="text">{site.name}</p>
          <h1 className="mt-7 text-[2.5rem] leading-[0.96] text-[#223038] sm:text-[3.5rem] lg:text-[4.5rem]">
            <span className="block overflow-hidden">
              <span className="block" data-reveal="heading-line" style={{ ["--reveal-delay" as string]: "40ms" }}>
                Real conversations.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="block" data-reveal="heading-line" style={{ ["--reveal-delay" as string]: "140ms" }}>
                Real journeys.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="block text-[#0B98FF]" data-reveal="heading-line" style={{ ["--reveal-delay" as string]: "240ms" }}>
                Real lessons.
              </span>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-[#223038]/78 sm:text-lg" data-reveal="text" style={{ ["--reveal-delay" as string]: "220ms" }}>
            I sit down with founders, business owners, and interesting people
            for relaxed 25-minute conversations about their work, experience,
            challenges, and the lessons behind their journey.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" data-reveal="text" style={{ ["--reveal-delay" as string]: "320ms" }}>
            <a
              href="#guests"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f]"
            >
              Meet the Guests
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-7 py-3 text-sm font-medium text-[#223038] transition-colors duration-200 hover:border-[#223038]/40 hover:bg-white"
            >
              Suggest a Guest
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-[#223038]/62" data-reveal="text" style={{ ["--reveal-delay" as string]: "400ms" }}>
            <span className="h-px w-10 bg-[#223038]/20" aria-hidden="true" />
            <p>One guest. One conversation. A story worth hearing.</p>
          </div>
        </div>

        <div className="relative" data-reveal="photo" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B98FF] to-[#77BAFF] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-10 left-6 h-20 w-20 rounded-full border border-white/15"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/72">
                    Two cities, one conversation
                  </p>
                  <p className="mt-3 max-w-xs text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-[2rem]">
                    A shared table across time zones.
                  </p>
                </div>
                <p className="hidden text-right text-sm leading-6 text-white/76 sm:block">
                  {guest ? guest.date : "Date to be announced"}
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="rounded-[1.5rem] bg-white p-4 shadow-[0_18px_50px_rgba(34,48,56,0.12)] sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#223038]/55">
                      Host
                    </p>
                    <span className="inline-flex items-center gap-2 text-[0.68rem] font-medium text-[#223038]/55">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#4BB3FD]"
                        aria-hidden="true"
                      />
                      {site.host.city}
                    </span>
                  </div>
                  <Photo
                    src={hostPhoto}
                    name={site.host.name}
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 35vw, 80vw"
                    className="mt-4 aspect-[4/5] w-full rounded-[1rem]"
                    priority
                  />
                  <div className="mt-4">
                    <p className="text-lg font-semibold tracking-[-0.04em] text-[#223038]">
                      {site.host.name}
                    </p>
                    <p className="mt-1 text-sm text-[#223038]/65">
                      {site.host.shortLocation}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#223038]/10 pt-4">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#223038]/50">
                      Local time
                    </p>
                    <p className="mt-1 text-base font-medium text-[#223038]">
                      {site.host.localTime}
                    </p>
                  </div>
                </div>

                <div className="rounded-[1.5rem] bg-white p-4 shadow-[0_18px_50px_rgba(34,48,56,0.12)] sm:translate-y-8 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#223038]/55">
                      Upcoming guest
                    </p>
                    <span className="inline-flex items-center gap-2 text-[0.68rem] font-medium text-[#223038]/55">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#4BB3FD]"
                        aria-hidden="true"
                      />
                      {guest ? guest.location.split(",")[0].trim() : "Soon"}
                    </span>
                  </div>
                  <Photo
                    src={guestPhoto}
                    name={guest ? guest.name : "Guest"}
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 35vw, 80vw"
                    className="mt-4 aspect-[4/5] w-full rounded-[1rem]"
                  />
                  <div className="mt-4">
                    <p className="text-lg font-semibold tracking-[-0.04em] text-[#223038]">
                      {guest ? guest.name : "To be announced"}
                    </p>
                    <p className="mt-1 text-sm text-[#223038]/65">
                      {guest
                        ? guest.location
                        : "A new conversation is being planned"}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#223038]/10 pt-4">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#223038]/50">
                      Local time
                    </p>
                    <p className="mt-1 text-base font-medium text-[#223038]">
                      {guest ? guest.localTime : "To be confirmed"}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-sm text-white/76 sm:mt-10">
                {guest ? guest.date : "A new conversation date will be shared soon."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
