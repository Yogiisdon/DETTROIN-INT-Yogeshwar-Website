import "./WhyUs.css";

const FEATURES = [
  {
    title: "Strong Academic System",
    text: "Well-planned daily lessons, regular revision, periodic assessments, and doubt-clearing sessions keep every learner on track.",
  },
  {
    title: "Concept-Based Learning",
    text: "We teach understanding over memorising — building analytical thinking, logical reasoning, and practical knowledge.",
  },
  {
    title: "Experienced Faculty",
    text: "Qualified, dedicated teachers use interactive discussion, activity-based learning, and technology-supported teaching.",
  },
  {
    title: "Safe & Secure Campus",
    text: "CCTV monitoring, supervised campus areas, and structured discipline policies keep the focus on learning, not worry.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section section--parchment-deep whyus">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Why Excellence International School</p>
          <h2>The school parents in Aligarh choose.</h2>
          <p>Four commitments that shape every classroom, every day.</p>
        </div>

        <div className="whyus__grid">
          {FEATURES.map((f) => (
            <div className="whyus__card" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
