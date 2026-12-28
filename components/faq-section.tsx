import { AnimatedSection } from "@/components/animated-section";
import { faq } from "@/data/faq";

export function FaqSection() {
  return (
    <section id="faq" className="resume section wrap" aria-labelledby="faq-heading">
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
          {faq.map((item) => (
            <AnimatedSection className="faq-item" key={item.question}>
              <h3>{item.question}</h3>
              <div>
                <p>{item.answer}</p>
                {item.link && <a href={item.link.href}>{item.link.label}</a>}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
