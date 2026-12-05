import ContactForm from "../app/contact/ContactForm";

export default function ContactSection() {
  return (
    <>
      {/* HEADER */}
      <div className="page-header center">
        <h2 className="section-title">Request a Ride</h2>
        <p>
          Need safe, reliable transportation to a medical appointment?
          Complete the form below or contact us directly and our team will
          confirm your ride as quickly as possible.
        </p>
        <p className="callout">
          Call or Text:{" "}
          <a href="tel:2533749087">253-374-9087</a>
        </p>
      </div>

      <ContactForm />

      {/* CONTACT BOX */}
      <div className="info-box">
        <h3>Contact Information</h3>
        <p><strong>Phone:</strong> 253-374-9087</p>
        <p><strong>Email:</strong> info@noblemedicwheels.com</p>
        <p><strong>Hours:</strong> Mon–Fri 6 AM – 7 PM, Sat 8 AM – 5 PM. Sunday by appointment only.</p>
        <p><a href="tel:12533749087" className="btn-primary">Call 253-374-9087</a></p>
      </div>
    </>
  );
}
