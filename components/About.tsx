const points = [
  {
    number: "01",
    title: "Relaxed and human",
    text: "A friendly one-to-one conversation, not a performance.",
  },
  {
    number: "02",
    title: "Questions shared in advance",
    text: "Guests know what we will talk about before we record.",
  },
  {
    number: "03",
    title: "No pressure, no surprises",
    text: "A guest can skip a question, take a break, or stop at any time.",
  },
  {
    number: "04",
    title: "Shared only with permission",
    text: "Only short, meaningful clips may be published, and only with approval.",
  },
  {
    number: "05",
    title: "Built on trust",
    text: "The goal is a real relationship that can grow beyond one conversation.",
  },
  {
    number: "06",
    title: "The meaning behind the name",
    text: "Every guest is honoured for their thinking, experience, and story.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-[#F5F5F5] px-5 py-18 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center" data-reveal="text">
            About the series
          </p>
          <h2 className="mt-7 text-3xl leading-[1.08] text-[#223038] sm:text-4xl lg:text-5xl">
            <span className="block overflow-hidden">
              <span
                className="block"
                data-reveal="heading-line"
                style={{ ["--reveal-delay" as string]: "0ms" }}
              >
                A small series with a
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block"
                data-reveal="heading-line"
                style={{ ["--reveal-delay" as string]: "120ms" }}
              >
                <span
                  className="draw-underline text-[#0B98FF]"
                  data-reveal="text"
                  style={{ ["--reveal-delay" as string]: "120ms" }}
                >
                  simple belief.
                  <svg viewBox="0 0 320 40" aria-hidden="true" focusable="false">
                    <path d="M5 28 C 55 18, 95 36, 145 24 C 190 14, 235 34, 315 20" />
                  </svg>
                </span>
              </span>
            </span>
          </h2>
          <p
            className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#223038]/76 sm:text-lg"
            data-reveal="text"
            style={{ ["--reveal-delay" as string]: "180ms" }}
          >
            Minds We Honour is a one-to-one conversation series about people,
            their work, their experience, and the lessons others can learn from
            their journey.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {points.map((point, index) => (
            <article
              key={point.number}
              className="about-card"
              data-glow-card
              data-reveal="card"
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
            >
              <div className="about-card-glow" aria-hidden="true" />
              <p className="relative text-[2rem] font-semibold leading-none tracking-[-0.04em] text-transparent bg-gradient-to-br from-[#0B98FF] to-[#77BAFF] bg-clip-text sm:text-[2.4rem]">
                {point.number}
              </p>
              <h3 className="relative mt-6 text-xl leading-tight text-[#223038] sm:text-[1.35rem]">
                {point.title}
              </h3>
              <p className="relative mt-3 max-w-[30ch] text-sm leading-7 text-[#223038]/72 sm:max-w-none">
                {point.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
