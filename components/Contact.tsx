import { AnimatedHeading } from "@/components/AnimatedHeading";
import { MagneticLink } from "@/components/MagneticLink";
import { SilkBackground } from "@/components/SilkBackground";
import { site } from "@/data/site";
import { Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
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

export function Contact() {
  return (
    <section id="contact" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="contact-frame" data-reveal="card">
          <div className="contact-card">
            <SilkBackground seed={5} />
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
              <div>
                <p className="section-label" data-reveal="text">
                  Suggest a guest
                </p>
                <AnimatedHeading
                  as="h2"
                  className="mt-7 max-w-2xl text-3xl leading-[1.05] text-white sm:text-4xl lg:text-5xl"
                >
                  Know someone with a story worth sharing?
                </AnimatedHeading>
                <p
                  className="mt-8 max-w-xl text-base leading-8 text-white/85"
                  data-reveal="text"
                  style={{ ["--reveal-delay" as string]: "120ms" }}
                >
                  We would love to hear about founders, business owners, and
                  thoughtful people whose journeys could inspire others. Send a
                  name, a short note, or an introduction.
                </p>
              </div>

              <div
                className="contact-actions"
                data-reveal="text"
                style={{ ["--reveal-delay" as string]: "160ms" }}
              >
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-white/80">
                  Get in touch
                </p>
                <div className="mt-4 grid gap-3">
                  <a href={site.mailto} className="host-link">
                    <span className="host-link-icon contact-email-icon">
                      <Mail size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="host-link-title">Email</span>
                      <span className="host-link-desc">{site.email}</span>
                    </span>
                    <span className="host-link-arrow" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </a>
                  <a
                    href="https://wa.me/8801303856860"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="host-link"
                  >
                    <span className="host-link-icon contact-whatsapp-icon">
                      <FaWhatsapp size={22} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="host-link-title">WhatsApp</span>
                      <span className="host-link-desc">+880 1303 856 860</span>
                    </span>
                    <span className="host-link-arrow" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </a>
                </div>
                <div className="mt-7">
                  <MagneticLink
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="orbit-button contact-orbit-button"
                  >
                    <span className="orbit-button-label contact-orbit-label">
                      Suggest a Guest
                    </span>
                  </MagneticLink>
                </div>
                <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
                  A few lines is enough. We will take it from there.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
