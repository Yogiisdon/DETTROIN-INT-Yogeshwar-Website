import { useState } from "react";
import "./FAQ.css";

const FAQS = [
  {
    q: "Where is Excellence International School located?",
    a: "Excellence International School is located on Ramghat Road, Aligarh 202001, Uttar Pradesh — providing quality education in a supportive learning environment.",
  },
  {
    q: "Which classes are available for admission?",
    a: "Admissions are open across Pre-Primary (Play Group, Nursery, Kindergarten), Primary, and Middle School, depending on seat availability.",
  },
  {
    q: "Does the school provide extracurricular activities?",
    a: "Yes — students take part in sports, cultural activities, arts, and dedicated personality development programs.",
  },
  {
    q: "Is transportation available for students?",
    a: "Yes, the school offers safe and convenient transportation with well-maintained buses and experienced drivers on fixed routes.",
  },
  {
    q: "What makes Excellence International School one of the best in Aligarh?",
    a: "A focus on academic excellence, modern teaching methods, concept-based learning, a safe campus, and value-based education for every student.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq">
      <div className="container faq__row">
        <div className="section-head faq__head">
          <p className="eyebrow">FAQs</p>
          <h2>Common questions from parents.</h2>
        </div>

        <div className="faq__list">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div className={`faq__item ${isOpen ? "faq__item--open" : ""}`} key={item.q}>
                <button
                  className="faq__question"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq__icon">{isOpen ? "–" : "+"}</span>
                </button>
                {isOpen && <p className="faq__answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
