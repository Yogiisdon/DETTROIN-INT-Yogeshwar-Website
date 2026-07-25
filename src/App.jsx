import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import AcademicJourney from "./components/AcademicJourney";
import WhyUs from "./components/WhyUs";
import Holistic from "./components/Holistic";
import Testimonials from "./components/Testimonials";
import Values from "./components/Values";
import FAQ from "./components/FAQ";
import Admissions from "./components/Admissions";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <AcademicJourney />
      <WhyUs />
      <Holistic />
      <Testimonials />
      <Values />
      <FAQ />
      <Admissions />
      <Footer />
    </>
  );
}
