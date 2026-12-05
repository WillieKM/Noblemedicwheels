import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import FleetSection from "../components/FleetSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Noble Medic Wheels | Cabulance & NEMT in Seattle, Tacoma & Auburn, WA",
  description:
    "Non-emergency cabulance and medical transport across King, Pierce, Snohomish & Thurston County. Wheelchair, dialysis, discharge and stretcher rides.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Noble Medic Wheels — Non-Emergency Cabulance & Medical Transportation",
    description:
      "ADA-compliant non-emergency cabulance and NEMT serving Seattle, Tacoma, Renton, Kent, and all of King, Pierce, Snohomish & Thurston County.",
    url: "https://www.noblemedicwheels.com",
    images: [{ url: "/logo.jpg", width: 1177, height: 1186 }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section-light">
        <div className="container">
          <Reveal>
            <ServicesSection />
          </Reveal>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <Reveal>
            <FleetSection />
          </Reveal>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <Reveal>
            <TestimonialsSection />
          </Reveal>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <Reveal>
            <ContactSection />
          </Reveal>
        </div>
      </section>
    </>
  );
}
