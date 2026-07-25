import "./Testimonials.css";

const QUOTES = [
  {
    quote: "The teachers are caring, lessons are fun, and my child is growing in confidence, learning new skills, and enjoying school every day.",
    name: "Rakesh Sharma",
    rel: "Parent of Aarav, Class 5",
  },
  {
    quote: "The staff know every student well, encourage them to do their best, and create a positive environment where learning and friendship thrive.",
    name: "Neha Verma",
    rel: "Parent of Anaya, Class 3",
  },
  {
    quote: "My daughter enjoys learning, playing sports, and exploring her creativity — the school balances academics with fun activities beautifully.",
    name: "Amit Gupta",
    rel: "Parent of Vivaan, Class 7",
  },
  {
    quote: "Teachers are patient, kind, and dedicated. They make sure every child understands lessons and reach their full potential in a caring setting.",
    name: "Pooja Mehta",
    rel: "Parent of Riya, Class 4",
  },
  {
    quote: "My children get a global view of the world — different cultures, teamwork, and respect, alongside strong academic preparation.",
    name: "Sanjay Patel",
    rel: "Parent of Krish, Class 6",
  },
  {
    quote: "Learning is exciting here — hands-on activities, group projects, and creative lessons build real critical thinking.",
    name: "Anita Singh",
    rel: "Parent of Aarohi, Class 2",
  },
];

function initials(name) {
  return name.split(" ").map((n) => n[0]).join("");
}

export default function Testimonials() {
  return (
    <section className="section section--ink testimonials">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" style={{ color: "var(--gold-soft)" }}>Testimonials</p>
          <h2>What our school families say.</h2>
        </div>

        <div className="testimonials__grid">
          {QUOTES.map((q) => (
            <figure className="testimonials__card" key={q.name}>
              <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
              <figcaption>
                <span className="testimonials__avatar">{initials(q.name)}</span>
                <div>
                  <strong>{q.name}</strong>
                  <span>{q.rel}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
