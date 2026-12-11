import { AnimatedHeading } from "@/components/AnimatedHeading";

const steps = [
  {
    number: "01",
    title: "We agree on a time",
    text: "We find a time that feels comfortable and easy for the guest.",
  },
  {
    number: "02",
    title: "I send the questions in advance",
    text: "You see the topics before we record, so there is nothing to guess.",
  },
  {
    number: "03",
    title: "We talk for about 25 minutes on Google Meet",
    text: "A relaxed one-to-one conversation, a little shorter or longer if needed.",
  },
  {
    number: "04",
    title: "Short clips are shared only after guest approval",
    text: "If a clip is edited, you review it before anything is published.",
  },
];

export function HowItWorks() {
  return (
    <section id="format" className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:items-end">
          <div>
            <p className="section-label" data-reveal="text">How it works</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
            >
              Simple, clear, and respectful.
            </AnimatedHeading>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[#223038]/76 lg:justify-self-end" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            The format is meant to feel easy from the first message to the final
            clip. Every step is clear, and the guest stays in control.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="rounded-[1.5rem] border border-[#223038]/8 bg-white p-6"
              data-reveal="card"
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EBE6EF] text-sm font-semibold tracking-[-0.04em] text-[#223038]">
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-[#223038]/10" aria-hidden="true" />
              </div>
              <h3 className="mt-7 text-xl leading-tight text-[#223038]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#223038]/72">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
