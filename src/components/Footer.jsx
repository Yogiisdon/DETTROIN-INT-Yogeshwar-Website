import "./Footer.css";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <span className="nav__mark-badge">E</span>
          <div>
            <strong>Excellence International School</strong>
            <p>
              Ramghat Road, Aligarh 202001, Uttar Pradesh, India — committed to
              nurturing young minds through academic excellence and holistic
              development.
            </p>
          </div>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <a href="#about">About Us</a>
          <a href="#academics">Academics</a>
          <a href="#admissions">Admissions</a>
          <a href="#holistic">Life at EIS</a>
        </div>

        <div className="footer__col">
          <h4>Academics</h4>
          <a href="#academics">Pre-Primary</a>
          <a href="#academics">Primary School</a>
          <a href="#academics">Middle School</a>
          <a href="#academics">Daycare</a>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <a href="tel:+917055582117">+91 70555 82117</a>
          <a href="mailto:info@excellenceinternationalschool.com">info@excellenceinternationalschool.com</a>
          <a href="https://www.facebook.com/share/1GvbBbZqN5/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/excellence_school_aligarh" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>

      <div className="divider" />

      <div className="container footer__bottom">
        <span>© 2026 Excellence International School. All rights reserved.</span>
        <span className="footer__credit">Redesign concept for internship evaluation purposes.</span>
      </div>
    </footer>
  );
}
