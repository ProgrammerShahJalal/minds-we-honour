import { site } from "@/data/site";
import { AnimatedHeading } from "@/components/AnimatedHeading";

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
    <section className="border-y border-[#223038]/8 bg-[#EBE6EF]/45 px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="section-label" data-reveal="text">For future guests</p>
          <AnimatedHeading
            as="h2"
            className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
          >
            A good conversation should feel easy to say yes to.
          </AnimatedHeading>
          <p className="mt-8 max-w-md text-base leading-8 text-[#223038]/76" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            If you have a story, lesson, or journey others can learn from, I
            would be glad to hear it. The format is simple, respectful, and
            built around your comfort.
          </p>
          <a data-reveal="text" style={{ ["--reveal-delay" as string]: "200ms" }}
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f]"
          >
            Suggest a Guest
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {notes.map((note, index) => (
            <div
              key={note.title}
              className="rounded-[1.25rem] bg-white p-6 shadow-[0_1px_2px_rgba(34,48,56,0.04)]"
              data-reveal="card"
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
            >
              <h3 className="text-lg leading-tight text-[#223038]">
                {note.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#223038]/72">
                {note.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
