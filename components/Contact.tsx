import { site } from "@/data/site";
import { AnimatedHeading } from "@/components/AnimatedHeading";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 rounded-[2rem] bg-white p-8 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:p-12">
          <div>
            <p className="section-label" data-reveal="text">Suggest a guest</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 max-w-2xl text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
            >
              Know someone with a story worth sharing?
            </AnimatedHeading>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#223038]/76" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
              I would love to hear about founders, business owners, and
              thoughtful people whose journeys could inspire others. Send a name,
              a short note, or an introduction.
            </p>
          </div>

          <div className="lg:justify-self-end" data-reveal="text" style={{ ["--reveal-delay" as string]: "160ms" }}>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#223038]/50">
              Get in touch
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-lg font-medium tracking-[-0.02em] text-[#223038] underline decoration-[#77BAFF] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#0B98FF]"
            >
              {site.email}
            </a>
            <p className="mt-3 text-sm text-[#223038]/68">
              WhatsApp:{" "}
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#223038] underline decoration-[#77BAFF] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#0B98FF]"
              >
                {site.whatsappNumber}
              </a>
            </p>
            <div className="mt-8">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f]"
              >
                Suggest a Guest
              </a>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#223038]/62">
              A few lines is enough. I will take it from there.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
