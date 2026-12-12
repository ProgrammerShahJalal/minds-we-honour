import { AnimatedHeading } from "@/components/AnimatedHeading";
import { DarkGlowCards } from "@/components/DarkGlowCards";
import { EmberCanvas } from "@/components/EmberCanvas";

const points = [
  {
    title: "Relaxed and human",
    text: "A friendly one-to-one conversation, not a performance.",
  },
  {
    title: "Questions shared in advance",
    text: "Guests know what we will talk about before we record.",
  },
  {
    title: "No pressure, no surprises",
    text: "A guest can skip a question, take a break, or stop at any time.",
  },
  {
    title: "Shared only with permission",
    text: "Only short, meaningful clips may be published, and only with approval.",
  },
  {
    title: "Built on trust",
    text: "The goal is a real relationship that can grow beyond one conversation.",
  },
  {
    title: "The meaning behind the name",
    text: "Every guest is honoured for their thinking, experience, and story.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="dark-panel dark-panel--series relative px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <EmberCanvas />
      <div className="dark-panel-content mx-auto max-w-7xl text-center">
        <p className="section-label" data-reveal="text">
          About the series
        </p>
        <AnimatedHeading
          as="h2"
          className="mx-auto mt-7 max-w-4xl text-3xl leading-[1.08] text-white sm:text-4xl lg:text-5xl"
        >
          A small series with a{" "}
          <span className="series-heading-highlight">
            <span className="draw-underline">
              simple belief.
              <svg viewBox="0 0 320 40" fill="none" aria-hidden="true">
                <path
                  d="M5 28 C 55 18, 95 36, 145 24 C 190 14, 235 34, 315 20"
                  pathLength="1"
                />
              </svg>
            </span>
          </span>
        </AnimatedHeading>
        <p
          className="about-intro mx-auto mt-7 max-w-2xl text-base leading-8 sm:text-lg"
          data-reveal="text"
          style={{ ["--reveal-delay" as string]: "180ms" }}
        >
          Minds We Honour is a one-to-one conversation series about people,
          their work, their experience, and the lessons others can learn from
          their journey.
        </p>
        <DarkGlowCards cards={points} palette="series" />
      </div>
    </section>
  );
}
