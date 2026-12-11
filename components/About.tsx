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
];

export function About() {
  return (
    <section
      id="about"
      className="border-y border-[#223038]/8 bg-white px-5 py-18 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="section-label">About the series</p>
          <h2 className="mt-7 max-w-lg text-3xl leading-[1.05] text-[#223038] sm:text-4xl lg:text-5xl">
            A small series with a simple belief.
          </h2>
          <p className="mt-8 max-w-md text-base leading-8 text-[#223038]/76">
            Minds We Honour is a one-to-one conversation series about people,
            their work, their experience, and the lessons others can learn from
            their journey.
          </p>
          <div className="mt-10 rounded-[1.5rem] bg-[#F5F5F5] p-6 sm:p-7">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#223038]/52">
              The meaning behind the name
            </p>
            <p className="mt-4 text-lg leading-8 text-[#223038]">
              Every guest is honoured for their thinking, experience, and story.
            </p>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {points.map((point, index) => (
            <div
              key={point.title}
              className="border-t border-[#223038]/10 pt-5"
            >
              <p className="text-[0.72rem] font-medium tracking-[0.14em] text-[#0B98FF]">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-xl leading-tight text-[#223038]">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#223038]/72">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
