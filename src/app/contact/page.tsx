import type { Metadata } from "next";
import { ArrowRight, Briefcase, GraduationCap, Mail } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Tax Clinic Corner for institutional partnerships, educational opportunities, events, and general enquiries.",
};

const contacts = [
  {
    icon: Briefcase,
    title: "Partnerships & Institutional Enquiries",
    email: "advisory@taxcliniccorner.com",
    description:
      "For institutional collaborations, event requests, media partnerships, and strategic engagement opportunities.",
  },
  {
    icon: GraduationCap,
    title: "Education & Community Queries",
    email: "info@taxcliniccorner.com",
    description:
      "For session information, public learning opportunities, educational resources, and general institutional enquiries.",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="content-width contact-hero-inner">
          <div>
            <p className="section-eyebrow">Get In Touch</p>
            <h1>Direct Access to Fiscal Intelligence.</h1>
          </div>
          <p>
            Reach out to the TCC team. We use a digital-first process to route
            each inquiry to the appropriate institutional contact.
          </p>
        </div>
      </section>

      <section className="contact-options content-width">
        <div className="contact-options-heading">
          <p className="section-eyebrow">Direct email</p>
          <h2>How can we help?</h2>
        </div>
        <div className="contact-card-grid">
          {contacts.map(({ icon: Icon, title, email, description }) => (
            <article className="contact-card" key={email}>
              <span className="contact-card-icon">
                <Icon aria-hidden="true" size={21} />
              </span>
              <h3>{title}</h3>
              <a href={`mailto:${email}`} className="contact-email">
                {email}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <a href="mailto:hello@taxcliniccorner.com" className="contact-general">
          <Mail aria-hidden="true" size={18} />
          <span>
            <small>General inbox</small>
            <strong>hello@taxcliniccorner.com</strong>
          </span>
          <ArrowRight aria-hidden="true" size={17} />
        </a>
      </section>

      <section className="contact-bottom">
        <div className="content-width contact-bottom-inner">
          <p>Looking for TCC programmes and educational activities?</p>
          <Link href="/services" className="text-link">
            Explore our activities <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
