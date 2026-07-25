import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__row">
        <div className="hero__copy">
          <p className="eyebrow">Aligarh, Uttar Pradesh · Admissions Open 2026–27</p>
          <h1 className="hero__title">
            Shaping future leaders,
            <br />
            one curious mind at a time.
          </h1>
          <p className="hero__lede">
            Excellence International School blends a disciplined academic
            foundation with room to create, question, and grow — from
            Pre-Primary through Middle School.
          </p>
          <div className="hero__actions">
            <a href="#admissions" className="btn btn--primary">Start an Enquiry</a>
            <a href="#academics" className="btn btn--outline">Explore Academics</a>
          </div>
          <div className="hero__meta">
            <div>
              <span className="hero__meta-label">Address</span>
              Ramghat Road, Aligarh 202001, UP
            </div>
            <div className="hero__meta-divider" />
            <div>
              <span className="hero__meta-label">Admissions Line</span>
              +91 70555 82117
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <svg viewBox="0 0 420 460" className="hero__svg">
            <rect x="0" y="0" width="420" height="460" rx="6" fill="#7A1F2B" />
            <g opacity="0.16" stroke="#FAF6EF" strokeWidth="1.4">
              <line x1="30" y1="0" x2="30" y2="460" />
              <line x1="110" y1="0" x2="110" y2="460" />
              <line x1="190" y1="0" x2="190" y2="460" />
              <line x1="270" y1="0" x2="270" y2="460" />
              <line x1="350" y1="0" x2="350" y2="460" />
            </g>
            <circle cx="210" cy="190" r="86" fill="none" stroke="#E4C87F" strokeWidth="2" />
            <path d="M210 130 L245 175 L210 175 L210 250 L175 175 L210 175 Z" fill="#FAF6EF" opacity="0.92" />
            <text x="210" y="330" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="21" fill="#FAF6EF" fontWeight="600">
              Est. Aligarh
            </text>
            <text x="210" y="358" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" letterSpacing="2.4" fill="#E4C87F">
              KNOWLEDGE · CHARACTER · GROWTH
            </text>
          </svg>
          <div className="hero__badge">
            <strong>Pre-Primary</strong>
            <span>→</span>
            <strong>Middle School</strong>
          </div>
        </div>
      </div>

      <div className="hero__strip">
        <div className="container hero__strip-row">
          <span>Concept-Based Learning</span>
          <span>Experienced Faculty</span>
          <span>Safe, CCTV-Monitored Campus</span>
          <span>Sports · Arts · STREAM</span>
          <span>School Transport</span>
        </div>
      </div>
    </section>
  );
}
