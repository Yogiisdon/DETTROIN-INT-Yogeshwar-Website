import "./Holistic.css";

const ROWS = [
  {
    tag: "Sports & Physical Education",
    title: "Discipline, teamwork, and fitness on the field.",
    text: "Outdoor sports, indoor games, fitness activities, competitions, and yoga sessions build both physical health and mental strength.",
    glyph: "01",
  },
  {
    tag: "Cultural & Creative Activities",
    title: "Confidence, found through creative expression.",
    text: "Dance, music, drama, art & craft, debate, and annual functions give every student a stage to build communication skills and self-belief.",
    glyph: "02",
  },
  {
    tag: "Personality Development",
    title: "Life skills that carry beyond the classroom.",
    text: "Public speaking, leadership, discipline, teamwork, and moral education prepare students to face real-world challenges with confidence.",
    glyph: "03",
  },
  {
    tag: "Transportation",
    title: "Safe, supervised travel — door to classroom.",
    text: "Well-maintained buses, experienced drivers, and fixed routes give parents peace of mind, every single day.",
    glyph: "04",
  },
];

export default function Holistic() {
  return (
    <section id="holistic" className="section holistic">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Life at EIS</p>
          <h2>Holistic development, beyond the syllabus.</h2>
          <p>Academics is one half of the story. Here is the other.</p>
        </div>

        <div className="holistic__rows">
          {ROWS.map((r) => (
            <div className="holistic__row" key={r.tag}>
              <span className="holistic__glyph">{r.glyph}</span>
              <div className="holistic__row-body">
                <span className="holistic__tag">{r.tag}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
