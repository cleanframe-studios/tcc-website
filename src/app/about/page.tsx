import type { Metadata } from "next";
import { ArrowUpRight, Eye, ShieldCheck, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About TCC",
  description:
    "Learn about Tax Clinic Corner's mission, vision, and commitment to clear, law-led tax education in Nigeria.",
};

const principles = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To simplify Nigerian tax laws and foster a transparent, efficient ecosystem through professional discourse.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "A well-informed tax community characterized by voluntary compliance and high-level collaborative engagement.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We lead by the law, ensuring every strategy provided is rooted in absolute fiscal compliance and integrity.",
  },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/taxcliniccorner/" },
  { label: "X", href: "https://x.com/TaxClinicCorner" },
  { label: "Facebook", href: "https://www.facebook.com/share/1ZpdC82EFd/" },
  { label: "Instagram", href: "https://www.instagram.com/taxcliniccorner" },
  { label: "YouTube", href: "https://www.youtube.com/@taxcliniccorner" },
];

export default function AboutPage() {
  return (
    <main className="institution-page">
      <section className="institution-hero">
        <div className="institution-hero-inner">
          <div className="institution-hero-copy">
            <p className="section-eyebrow">Our Institution</p>
            <h1>Defining Fiscal Intelligence</h1>
            <p className="institution-hero-lede">
              Tax Clinic Corner is a national think-tank dedicated to the
              modernization and simplification of the Nigerian tax landscape
              through authoritative insights.
            </p>
            <span className="institution-registration">
              CAC Registered Entity (RC: 9820867)
            </span>
          </div>
          <div className="institution-hero-note" aria-label="Our focus">
            <span className="institution-note-mark" aria-hidden="true">
              TCC
            </span>
            <p>We lead by the law</p>
            <span>Tax Clinic Corner</span>
          </div>
        </div>
      </section>

      <section className="institution-principles">
        <div className="content-width">
          <div className="institution-section-heading">
            <div>
              <p className="section-eyebrow">Core Foundations</p>
              <h2>Driven by Purpose and Law</h2>
            </div>
          </div>
          <div className="institution-principle-grid">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article className="institution-principle-card" key={title}>
                <span className="institution-principle-index">
                  0{index + 1}
                </span>
                <Icon aria-hidden="true" size={23} strokeWidth={1.7} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="institution-community content-width">
        <div>
          <p className="section-eyebrow">Digital Community</p>
          <h2>Connect With Our Socials</h2>
          <p>
            Join the conversation and stay updated with the latest tax policies,
            professional insights, and regulatory frameworks across our official
            channels.
          </p>
        </div>
        <div className="institution-social-links">
          {socialLinks.map(({ label, href }) => (
            <a
              href={href}
              key={label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
