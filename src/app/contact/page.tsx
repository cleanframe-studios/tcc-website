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
    title: "Partnerships & institutional enquiries",
    email: "advisory@taxcliniccorner.com",
    description:
      "For institutional collaborations, event requests, media partnerships, and strategic engagement opportunities.",
  },
  {
    icon: GraduationCap,
    title: "Education & community queries",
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
            <p className="section-eyebrow">Get in touch</p>
            <h1>Start a conversation with TCC.</h1>
          </div>
          <p>
            Choose the inbox that best fits your enquiry. Email opens in your
            mail application; this site does not collect or store a message.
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
