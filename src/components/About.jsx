import "./About.css";

const MISSION = [
  "Deliver high-quality education",
  "Encourage curiosity and creativity",
  "Develop strong academic foundations",
  "Promote discipline and ethical values",
  "Prepare students for future opportunities",
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__row">
        <div className="about__col">
          <p className="eyebrow">About the School</p>
          <h2>
            Modern education, built on a
            <br />
            balanced foundation.
          </h2>
          <p className="about__body">
            Excellence International School, Aligarh is dedicated to providing
            modern education with a balanced approach to academics,
            co-curricular activities, and character development. We believe
            learning should build knowledge, critical thinking, discipline,
            and life skills — with every child receiving personal attention
            and encouragement to reach their goals.
          </p>
          <div className="about__vision">
            <span className="about__vision-label">Vision</span>
            <p>
              To create confident, responsible, and innovative individuals
              who contribute positively to society.
            </p>
          </div>
        </div>

        <div className="about__col">
          <div className="about__card">
            <span className="about__card-label">Our Mission</span>
            <ul className="about__mission">
              {MISSION.map((item, i) => (
                <li key={item}>
                  <span className="about__mission-index">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
