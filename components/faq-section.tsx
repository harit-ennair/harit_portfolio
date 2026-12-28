import { AnimatedSection } from "@/components/animated-section";
import { faq } from "@/data/faq";

export function FaqSection() {
  return (
    <section id="faq" className="resume faq-section section wrap" aria-labelledby="faq-heading">
      <AnimatedSection direction="left" className="section-rail">
        <span>Questions</span>
        <span>05 / FAQ</span>
      </AnimatedSection>
      <div className="section-content">
        <AnimatedSection className="section-topline">
          <h2 id="faq-heading">
            QUICK <br />
            ANSWERS.
          </h2>
          <span className="line-stroke" />
        </AnimatedSection>
        <div className="faq-list">
          {faq.map((item, index) => {
            const questionId = `faq-question-${index + 1}`;
            const answerId = `faq-answer-${index + 1}`;

            return (
              <AnimatedSection className="faq-item-wrap" key={item.question}>
                <article className="faq-item" aria-labelledby={questionId} aria-describedby={answerId}>
                  <div className="faq-question">
                    <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <h3 id={questionId}>{item.question}</h3>
                  </div>
                  <div className="faq-answer" id={answerId}>
                    <p>{item.answer}</p>
                    {item.link && <a href={item.link.href}>{item.link.label}</a>}
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
