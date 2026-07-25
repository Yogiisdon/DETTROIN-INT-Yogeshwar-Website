# Excellence International School — Website Redesign

Dettroin Full Stack Developer Internship — Round 1 Submission
(Website Redesign Challenge)

## Candidate Details

- **Full Name:** _[ADD YOUR FULL NAME]_
- **Intern ID:** _[ADD YOUR INTERN ID]_
- **Email Address:** yogeshwarsingh847@gmail.com
- **GitHub Username:** Yogiisdon
- **Selected Website:** [excellenceinternationalschool.com](https://excellenceinternationalschool.com/)
- **Live Demo Link:** _[ADD YOUR VERCEL DEPLOYMENT URL AFTER DEPLOYING]_

## Technologies Used

- **React 19** (Vite build tooling)
- **Plain CSS** with a custom design-token system (CSS variables) — no UI framework, hand-built layout
- **Google Fonts:** Fraunces (display serif) + Inter (body sans)
- Deployed on **Vercel**

## About This Redesign

The original site is a simple, dense informational page. This redesign keeps
every piece of real content — programs, mission, contact details, testimonials —
but rebuilds the presentation around an editorial, prospectus-style layout
inspired by the clean, confident, typography-led design language used by
elite university admissions sites (large serif headlines, generous
whitespace, a restrained crimson/gold academic palette, and structured grid
sections) rather than a generic template.

## Key Improvements Made

- **Visual identity:** introduced a cohesive design system (color tokens,
  serif/sans type pairing, consistent spacing scale) instead of default
  browser styling.
- **Information architecture:** grouped content into clear sections —
  Hero, About, Academic Stages, Why Us, Life at EIS, Testimonials,
  Values, FAQ, Admissions, Footer — each reachable from a sticky nav.
- **Signature "Academic Journey" module:** a stepped rail visualizing the
  real Pre-Primary → Primary → Middle School progression, instead of a
  flat bullet list.
- **Responsiveness:** fully responsive from 320px mobile up through large
  desktop, verified at 320 / 375 / 414 / 768 / 820 / 1024 / 1280 / 1440px
  with zero horizontal overflow.
- **Accessibility:** skip-to-content link, visible focus states on all
  interactive elements, semantic landmarks (`header`, `main`, `footer`),
  descriptive form labels.
- **Performance:** minimal dependency footprint (no CSS framework), trimmed
  font weights, `preconnect` hints for font loading, production build
  ~66KB gzipped JS.
- **Functional admissions enquiry form** with client-side validation and a
  confirmation state (ready to be wired to a real backend/email service).
- **Interactive FAQ accordion** answering the questions prospective parents
  actually ask.

## Running Locally

```bash
npm install
npm run dev       # start dev server
npm run build     # production build
npm run preview   # preview the production build
```

## Project Structure

```
src/
  components/     # one component + one stylesheet per section
  index.css       # design tokens + global styles
  App.jsx         # page composition
public/
  favicon.svg
```
