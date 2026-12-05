import { notFound } from "next/navigation";
import Link from "next/link";
import { serviceDetails } from "../../../lib/serviceData";
import Reveal from "../../../components/Reveal";

export async function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const route = await params;
  const s = serviceDetails.find((x) => x.slug === route.slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDesc,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDesc, url: `https://www.noblemedicwheels.com/services/${s.slug}`, images: [{ url: "/logo.jpg", width: 1177, height: 1186 }] },
  };
}

export default async function ServicePage({ params }) {
  const route = await params;
  const s = serviceDetails.find((x) => x.slug === route.slug);
  if (!s) notFound();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <main className="page">
      <section className="page-header">
        <div className="container">
          <p className="location-breadcrumb"><Link href="/services">Services</Link> &rsaquo; {s.name}</p>
          <h1>{s.name} in Western Washington</h1>
          <p>{s.intro}</p>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">Request a Ride</Link>
            <a href="tel:12533749087" className="btn-outline-teal">Call 253-374-9087</a>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <Reveal className="boxed-card">
            <h2>Who This Is For</h2>
            <ul className="list" style={{ marginTop: "1rem" }}>{s.whoFor.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <Reveal className="boxed-card">
            <h2>How It Works</h2>
            <ol className="list" style={{ marginTop: "1rem" }}>{s.howItWorks.map((x) => <li key={x}>{x}</li>)}</ol>
          </Reveal>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <Reveal className="boxed-card">
            <h2>Common Questions</h2>
            {s.faqs.map(([q, a]) => (
              <div key={q} style={{ marginTop: "1rem" }}><h3>{q}</h3><p>{a}</p></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <h2 className="section-title">Other Services</h2>
          <p style={{ marginTop: "1rem" }}>
            {serviceDetails.filter((x) => x.slug !== s.slug).map((x, i) => (
              <span key={x.slug}>{i > 0 && " · "}<Link href={`/services/${x.slug}`}>{x.name}</Link></span>
            ))}
            {" · "}<Link href="/service-area">Service area</Link>
          </p>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}
