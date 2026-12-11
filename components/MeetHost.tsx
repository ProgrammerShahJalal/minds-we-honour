import { Photo } from "@/components/Photo";
import { getPublicImage } from "@/lib/images";
import { site } from "@/data/site";
import { AnimatedHeading } from "@/components/AnimatedHeading";

export function MeetHost() {
  const photo = getPublicImage("host", site.host.photoSlug);

  return (
    <section id="host" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-center lg:gap-16">
        <div className="relative" data-reveal="photo">
          <div
            className="absolute -left-4 top-6 hidden h-28 w-28 rounded-full border border-[#0B98FF]/25 sm:block"
            aria-hidden="true"
          />
          <div className="relative rounded-[2rem] bg-[#EBE6EF] p-3 sm:p-4">
            <Photo
              src={photo}
              name={site.host.name}
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="aspect-[4/5] w-full rounded-[1.5rem]"
            />
          </div>
        </div>

        <div>
          <p className="section-label" data-reveal="text">Meet the host</p>
          <AnimatedHeading
            as="h2"
            className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
          >
            Hi, I am Shah Jalal.
          </AnimatedHeading>
          <p className="mt-4 text-base font-medium text-[#223038]/72" data-reveal="text" style={{ ["--reveal-delay" as string]: "100ms" }}>
            {site.host.role}
          </p>
          <p className="mt-1 text-base text-[#223038]/62" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            {site.host.location}
          </p>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#223038]/78" data-reveal="text" style={{ ["--reveal-delay" as string]: "160ms" }}>
            {site.host.bio}
          </p>

          <div className="mt-8 border-l-2 border-[#77BAFF] pl-5" data-reveal="text" style={{ ["--reveal-delay" as string]: "220ms" }}>
            <p className="text-sm leading-7 text-[#223038]/68">
              I believe good conversations can open doors, build trust, and leave
              people with something useful to carry forward.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3" data-reveal="text" style={{ ["--reveal-delay" as string]: "280ms" }}>
            <a
              href={site.host.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f]"
            >
              LinkedIn
            </a>
            <a
              href={site.host.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-6 py-3 text-sm font-medium text-[#223038] transition-colors duration-200 hover:border-[#223038]/40 hover:bg-white"
            >
              Website
            </a>
            <a
              href={site.host.siteready}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#223038]/20 px-6 py-3 text-sm font-medium text-[#223038] transition-colors duration-200 hover:border-[#223038]/40 hover:bg-white"
            >
              SiteReady
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
