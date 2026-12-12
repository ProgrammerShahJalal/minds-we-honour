import { Photo } from "@/components/Photo";
import { getPublicImage } from "@/lib/images";
import { getHeroSnapshot } from "@/lib/hero-server";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { UpcomingConversationGate } from "@/components/UpcomingConversationGate";

export async function UpcomingConversation() {
  const { state } = await getHeroSnapshot();
  const guest = state.kind === "upcoming" ? state.guest : undefined;

  if (!guest) return null;

  const photo = getPublicImage("guests", guest.slug);

  return (
    <UpcomingConversationGate guest={guest}>
      <section className="px-5 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label" data-reveal="text">Upcoming conversation</p>
            <AnimatedHeading
              as="h2"
              className="mt-7 text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl"
            >
              The next conversation.
            </AnimatedHeading>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#223038]/68" data-reveal="text" style={{ ["--reveal-delay" as string]: "120ms" }}>
            One guest at a time, with space for a real story and a thoughtful
            exchange.
          </p>
        </div>

        <div className="mt-12 grid gap-8 rounded-[2rem] border border-[#223038]/8 bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10 lg:p-10" data-reveal="card">
          <div data-reveal="photo">
            <Photo
              src={photo}
              name={guest.name}
              sizes="(min-width: 1024px) 34vw, 90vw"
              className="aspect-[4/5] w-full rounded-[1.5rem]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex rounded-full bg-[#EBE6EF] px-3 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#223038]">
                {guest.status}
              </span>
              <span className="text-sm text-[#223038]/60">{guest.format}</span>
            </div>

            <p className="mt-6 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-[#223038]/52">
              {guest.date}
            </p>
            <h3 className="mt-3 text-3xl leading-[1.02] text-[#223038] sm:text-4xl">
              {guest.name}
            </h3>
            <p className="mt-3 text-base text-[#223038]/72">
              {guest.role}, {guest.company}
            </p>
            <p className="mt-1 text-base text-[#223038]/62">{guest.location}</p>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#223038]/78">
              {guest.intro}
            </p>

            <dl className="mt-8 grid gap-5 border-y border-[#223038]/10 py-6 sm:grid-cols-2">
              <div>
                <dt className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#223038]/50">
                  Time
                </dt>
                <dd className="mt-2 text-sm leading-7 text-[#223038]">
                  {guest.time}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#223038]/50">
                  Duration
                </dt>
                <dd className="mt-2 text-sm leading-7 text-[#223038]">
                  {guest.duration}
                </dd>
              </div>
            </dl>

            <div className="mt-7">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#223038]/50">
                Topics we plan to explore
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {guest.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-[#223038]/10 bg-[#F5F5F5] px-3.5 py-2 text-sm leading-5 text-[#223038]/78"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      </section>
    </UpcomingConversationGate>
  );
}
