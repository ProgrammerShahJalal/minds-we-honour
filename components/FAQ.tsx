import { FAQAccordion } from "@/components/FAQAccordion";
import { faq } from "@/data/faq";

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export function FAQ() {
  return (
    <section
      id="faq"
      className="faq-section px-5 py-18 sm:px-6 sm:py-24 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-7xl">
        <p className="section-label justify-center" data-reveal="text">
          FAQ
        </p>
        <h2
          className="display-heading mt-7 text-center text-3xl leading-[1.05] text-[#16302a] sm:text-4xl lg:text-5xl"
          data-reveal="text"
        >
          Frequently asked{" "}
          <span className="faq-heading-gradient">questions</span>
        </h2>
        <div className="mx-auto mt-12 max-w-[880px]" data-reveal="card">
          <FAQAccordion />
        </div>
      </div>
    </section>
  );
}
