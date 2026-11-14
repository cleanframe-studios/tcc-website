import type { Metadata } from "next";
import { ArrowUpRight, Eye, ShieldCheck, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About TCC",
  description:
    "Learn about Tax Clinic Corner and TCC Educational Media Ltd, and our mission to simplify Nigerian tax laws through education and professional discourse.",
};

const principles = [
  {
    icon: Target,
    title: "Our mission",
    description:
      "To simplify Nigerian tax laws and foster a transparent, efficient ecosystem through professional discourse.",
  },
  {
    icon: Eye,
    title: "Our vision",
    description:
      "A well-informed tax community characterized by voluntary compliance and high-level collaborative engagement.",
  },
  {
    icon: ShieldCheck,
    title: "Our principle",
    description:
      "We lead by the law, grounding our educational work in the applicable framework and approaching it with integrity.",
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
            <p className="section-eyebrow">Our institution</p>
            <h1>Tax knowledge belongs in the public conversation.</h1>
            <p className="institution-hero-lede">
              Tax Clinic Corner makes Nigerian tax information clearer through
              educational media, research, capacity building and events.
            </p>
            <span className="institution-registration">
              TCC Educational Media Ltd <span aria-hidden="true">·</span> CAC RC
              9820867
            </span>
          </div>
          <div className="institution-hero-note" aria-label="Our focus">
            <span className="institution-note-mark" aria-hidden="true">
              TCC
            </span>
            <p>Education, informed by law.</p>
            <span>Tax Clinic Corner</span>
          </div>
        </div>
      </section>

      <section className="institution-overview content-width">
        <div>
          <p className="section-eyebrow">Who we are</p>
          <h2>An educational platform for a changing tax landscape.</h2>
        </div>
        <div className="institution-overview-copy">
          <p>
            Tax Clinic Corner is the public-facing platform of TCC Educational
            Media Ltd. We translate tax policy and legislation into accessible
            public learning, and create spaces for informed professional
            discussion.
          </p>
          <p>
            Our work is educational. TCC is not a tax filing service or a
            substitute for professional tax, legal or financial advice.
          </p>
        </div>
      </section>

      <section className="institution-principles">
        <div className="content-width">
          <div className="institution-section-heading">
            <div>
              <p className="section-eyebrow">What guides us</p>
              <h2>Purpose, perspective and integrity.</h2>
            </div>
            <p>
              Our work is grounded in clear communication, professional
              discourse and respect for the law.
            </p>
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
          <p className="section-eyebrow">Digital community</p>
          <h2>Continue the conversation.</h2>
          <p>
            Follow TCC for tax education, professional insights and updates
            across our official channels.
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
