import { useEffect, useState } from "react";
import "./Navbar.css";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Why Us", href: "#why-us" },
  { label: "Life at EIS", href: "#holistic" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__row">
        <a href="#top" className="nav__mark">
          <span className="nav__mark-badge">E</span>
          <span className="nav__mark-text">
            Excellence
            <em>International School</em>
          </span>
        </a>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <a href="#admissions" className="btn btn--primary nav__cta">Admissions Open</a>

        <button
          className={`nav__burger ${open ? "nav__burger--open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <div className="nav__mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#admissions" className="btn btn--primary" onClick={() => setOpen(false)}>
            Admissions Open
          </a>
        </div>
      )}
    </header>
  );
}
