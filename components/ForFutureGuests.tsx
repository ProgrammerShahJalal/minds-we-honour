import { AnimatedHeading } from "@/components/AnimatedHeading";
import { DarkGlowCards } from "@/components/DarkGlowCards";
import { SilkBackground } from "@/components/SilkBackground";
import { site } from "@/data/site";

const notes = [
  {
    title: "Relaxed and short",
    text: "A friendly 25-minute conversation, with room to go a little shorter or longer.",
  },
  {
    title: "No surprises",
    text: "Questions are shared before recording so you can feel prepared.",
  },
  {
    title: "No fees, no hidden charges",
    text: "This is a genuine conversation, not a paid placement.",
  },
  {
    title: "Respectful and pressure-free",
    text: "You can skip a question, pause, or stop whenever you need to.",
  },
  {
    title: "Shared with care",
    text: "Short clips may be shared on LinkedIn, Facebook, Instagram, and YouTube.",
  },
  {
    title: "You stay in control",
    text: "Edited clips are published only after your approval. A full copy of the original recording can be provided when agreed.",
  },
];

export function ForFutureGuests() {
  return (
    <section
      id="future-guests"
      className="dark-panel dark-panel--future relative px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <SilkBackground seed={3} />
      <div className="dark-panel-content mx-auto max-w-7xl text-center">
        <p className="section-label" data-reveal="text">
          For future guests
        </p>
        <AnimatedHeading
          as="h2"
          className="mx-auto mt-7 max-w-4xl text-3xl leading-[1.08] text-white sm:text-4xl lg:text-5xl"
        >
          A good conversation should feel{" "}
          <span className="future-heading-highlight">
            <span className="draw-underline">
              easy to say yes to
              <svg viewBox="0 0 300 18" fill="none" aria-hidden="true">
                <path
                  d="M3 13C59 3 114 4 165 9c50 5 88 6 132-3"
                  pathLength="1"
                />
              </svg>
            </span>
            .
          </span>
        </AnimatedHeading>
        <p
          className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg"
          data-reveal="text"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          If you have a story, lesson, or journey others can learn from, we would
          be glad to hear it. The format is simple, respectful, and built around
          your comfort.
        </p>

        <DarkGlowCards cards={notes} palette="future" />

        <a
          data-reveal="text"
          style={{ ["--reveal-delay" as string]: "200ms" }}
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="orbit-button future-orbit-button"
        >
          <span className="orbit-button-label future-orbit-label">
            Suggest a Guest
          </span>
        </a>
      </div>
    </section>
  );
}
