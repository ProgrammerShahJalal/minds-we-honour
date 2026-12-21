import { Photo } from "@/components/Photo";
import { getPublicImage } from "@/lib/images";
import { site } from "@/data/site";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { HostStats } from "@/components/HostStats";
import { Gauge, Globe2 } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";

function LinkedInIcon() {
  return <FaLinkedinIn size={20} aria-hidden="true" />;
}

function GlobeIcon() {
  return <Globe2 size={20} strokeWidth={1.7} aria-hidden="true" />;
}

function GaugeIcon() {
  return <Gauge size={20} strokeWidth={1.7} aria-hidden="true" />;
}

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const linkCards = [
  {
    name: "LinkedIn",
    description: "Connect with me",
    href: site.host.linkedin,
    Icon: LinkedInIcon,
  },
  {
    name: "Website",
    description: "See my work",
    href: site.host.website,
    Icon: GlobeIcon,
  },
  {
    name: "SiteReady",
    description: "Free website readiness checker",
    href: site.host.siteready,
    Icon: GaugeIcon,
  },
];

export function MeetHost() {
  const photo = getPublicImage("host", site.host.photoSlug);

  return (
    <section id="host" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-14">
        <div
          className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none"
          data-reveal="photo"
        >
          <div className="host-photo-frame">
            <div className="host-photo-inner">
              <Photo
                src={photo}
                name={site.host.name}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
                className="aspect-[4/5] w-full"
              />
              <div className="host-photo-chip">
                <p className="text-base font-semibold text-[#16302a]">
                  {site.host.name}
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-[#16302a]/68">
                  Host, {site.host.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-2xl lg:mx-0 lg:max-w-none">
          <p className="section-label" data-reveal="text">
            Meet the host
          </p>
          <AnimatedHeading
            as="h2"
            className="mt-6 text-3xl leading-[1.05] text-[#16302a] sm:text-4xl lg:text-[3.25rem]"
          >
            Hi, I am Shah Jalal.
          </AnimatedHeading>
          <p
            className="mt-4 text-base font-medium text-[#16302a]/72"
            data-reveal="text"
            style={{ ["--reveal-delay" as string]: "100ms" }}
          >
            {site.host.role}
          </p>
          <p
            className="mt-5 max-w-2xl text-base leading-8 text-[#16302a]/78"
            data-reveal="text"
            style={{ ["--reveal-delay" as string]: "140ms" }}
          >
            {site.host.bio}
          </p>

          <figure
            className="host-quote mt-8"
            data-reveal="text"
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <span className="host-quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="host-quote-text">
              I believe good conversations can open doors, build trust, and leave
              people with something useful to carry forward.
            </blockquote>
          </figure>

          <div
            className="mt-8"
            data-reveal="card"
            style={{ ["--reveal-delay" as string]: "260ms" }}
          >
            <HostStats />
          </div>

          <div className="mt-6 grid gap-3">
            {linkCards.map(({ name, description, href, Icon }, index) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="host-link"
                data-reveal="card"
                style={{
                  ["--reveal-delay" as string]: `${320 + index * 70}ms`,
                }}
              >
                <span className="host-link-icon">
                  <Icon />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="host-link-title">{name}</span>
                  <span className="host-link-desc">{description}</span>
                </span>
                <span className="host-link-arrow">
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
