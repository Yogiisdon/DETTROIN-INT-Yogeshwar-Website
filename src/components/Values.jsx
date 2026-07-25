import "./Values.css";

const VALUES = ["Honesty", "Integrity", "Respect", "Discipline", "Compassion", "Responsibility"];

export default function Values() {
  return (
    <section className="section section--tight values">
      <div className="container">
        <div className="values__row">
          <div className="values__intro">
            <p className="eyebrow">Value-Based Education</p>
            <h2>Character, taught alongside curriculum.</h2>
          </div>
          <ul className="values__list">
            {VALUES.map((v, i) => (
              <li key={v}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
