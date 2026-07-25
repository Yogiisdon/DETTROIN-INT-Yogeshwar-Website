import { useState } from "react";
import "./Admissions.css";

const GRADES = [
  "Play Group", "Nursery", "Kindergarten", "Daycare",
  "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th",
];

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="admissions" className="section section--parchment-deep admissions">
      <div className="container admissions__row">
        <div className="admissions__intro">
          <p className="eyebrow">Admissions 2026–27</p>
          <h2>Begin the enquiry — we'll take it from there.</h2>
          <p>
            Share a few details and our admissions team will reach out with
            seat availability, fee structure, and the next steps for your
            child's grade.
          </p>

          <div className="admissions__contact">
            <div>
              <span className="hero__meta-label">Call</span>
              +91 70555 82117
            </div>
            <div>
              <span className="hero__meta-label">Email</span>
              info@excellenceinternationalschool.com
            </div>
            <div>
              <span className="hero__meta-label">Visit</span>
              Ramghat Road, Aligarh 202001, UP
            </div>
          </div>
        </div>

        <form className="admissions__form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="admissions__success">
              <h3>Enquiry received.</h3>
              <p>Our admissions team will contact you shortly. Thank you for considering Excellence International School.</p>
            </div>
          ) : (
            <>
              <label>
                Parent / Guardian Name
                <input type="text" required placeholder="Full name" />
              </label>
              <div className="admissions__form-grid">
                <label>
                  Phone Number
                  <input type="tel" required placeholder="+91" />
                </label>
                <label>
                  Grade Applying For
                  <select required defaultValue="">
                    <option value="" disabled>Select grade</option>
                    {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </label>
              </div>
              <label>
                Message (optional)
                <textarea rows={3} placeholder="Tell us a little about your child" />
              </label>
              <button type="submit" className="btn btn--primary">Submit Enquiry</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
