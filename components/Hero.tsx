import dynamic from "next/dynamic";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { HeroStage } from "@/components/HeroStage";
import { MagneticLink } from "@/components/MagneticLink";
import { guests } from "@/data/guests";
import { site } from "@/data/site";
import { getHeroSnapshot } from "@/lib/hero-server";
import { getPublicImage } from "@/lib/images";

const HeroCountdown = dynamic(() =>
  import("@/components/HeroCountdown").then((mod) => mod.HeroCountdown),
);

export async function Hero() {
  const { now, state: initialState } = await getHeroSnapshot();
  const isInvitation = initialState.kind === "invitation";

  const hostPhoto = getPublicImage("host", site.host.photoSlug);
  const guestPhotos: Record<string, string | null> = Object.fromEntries(
    guests.map((guest) => [guest.slug, getPublicImage("guests", guest.slug)]),
  );

  return (
    <section className="px-5 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="hero-layout mx-auto max-w-7xl">
        <div className="hero-copy max-w-2xl">
          <p className="section-label">{site.name}</p>
          <AnimatedHeading
            as="h1"
            immediate
            delay={180}
            className="mt-7 text-[2.5rem] leading-[0.96] text-[#223038] sm:text-[3.5rem] xl:text-[3.75rem]"
          >
            <span className="block">Real conversations.</span>
            <span className="block">Real journeys.</span>
            <span className="hero-headline-accent block">Real lessons.</span>
          </AnimatedHeading>
          <p
            className="mt-6 text-base leading-8 text-[#223038]/78 sm:text-lg"
            data-reveal="text"
            style={{ ["--reveal-delay" as string]: "760ms" }}
          >
            I sit down with founders, business owners, and interesting people
            for relaxed 25-minute conversations about their work, experience,
            challenges, and the lessons behind their journey.
          </p>
          <div
            className="hero-actions mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            data-reveal="text"
            style={{ ["--reveal-delay" as string]: "860ms" }}
          >
            {!isInvitation ? (
              <a
                href="#guests"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-7 py-3 text-sm font-medium text-white hover:bg-[#31444f]"
              >
                Meet the Guests
              </a>
            ) : null}
            <MagneticLink
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isInvitation
                  ? "inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-7 py-3 text-sm font-medium text-white hover:bg-[#31444f]"
                  : "inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-7 py-3 text-sm font-medium text-[#223038] hover:border-[#223038]/40 hover:bg-white"
              }
            >
              Suggest a Guest
            </MagneticLink>
          </div>
          {initialState.kind === "upcoming" ? (
            <HeroCountdown guest={initialState.guest} initialNow={now} />
          ) : null}
        </div>

        <HeroStage
          initialState={initialState}
          initialNow={now}
          guests={guests}
          host={{
            name: site.host.name,
            city: site.host.city,
            localTime: site.host.localTime,
          }}
          hostPhoto={hostPhoto}
          guestPhotos={guestPhotos}
        />
      </div>
    </section>
  );
}
