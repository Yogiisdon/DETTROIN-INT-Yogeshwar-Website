import "./AcademicJourney.css";

const STAGES = [
  {
    step: "Stage 01",
    name: "Pre-Primary",
    tag: "Play Group · Nursery · KG",
    focus: [
      "Play-based learning",
      "Language development",
      "Basic numeracy skills",
      "Social interaction",
    ],
  },
  {
    step: "Stage 02",
    name: "Primary",
    tag: "Class 1 – 5",
    focus: [
      "Reading & writing skills",
      "Fundamental mathematics",
      "Basic science concepts",
      "Moral values & good habits",
    ],
  },
  {
    step: "Stage 03",
    name: "Middle School",
    tag: "Class 6 – 8",
    focus: [
      "Advanced reading & writing",
      "Concept-based mathematics",
      "Science exploration",
      "Communication & presentation",
    ],
  },
  {
    step: "Alongside",
    name: "Daycare",
    tag: "For working parents",
    focus: [
      "Safe, supervised environment",
      "Play & activity-based engagement",
      "Rest and relaxation time",
      "Social interaction with peers",
    ],
  },
];

export default function AcademicJourney() {
  return (
    <section id="academics" className="section journey">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Academic Stages</p>
          <h2>A structured journey, stage by stage.</h2>
          <p>
            Each stage is built for the way children actually learn at that
            age — from first play-based discoveries to confident, concept-led
            thinking in Middle School.
          </p>
        </div>

        <div className="journey__rail">
          {STAGES.map((s, i) => (
            <div className="journey__stage" key={s.name}>
              <div className="journey__stage-head">
                <span className="journey__step">{s.step}</span>
                <h3>{s.name}</h3>
                <span className="journey__tag">{s.tag}</span>
              </div>
              <ul className="journey__focus">
                {s.focus.map((f) => <li key={f}>{f}</li>)}
              </ul>
              {i < STAGES.length - 1 && <div className="journey__connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
