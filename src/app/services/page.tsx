import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ServicePillars from "../components/ServicePillars";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Tax Clinic Corner's conferences, public tax education, research publications, media broadcasts, and community learning programs.",
};

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="content-width services-hero-inner">
          <div>
            <p className="section-eyebrow">Core Activities</p>
            <h1>Bridging the Knowledge Gap</h1>
          </div>
          <div className="services-hero-copy">
            <p>
              Explore how TCC Educational Media delivers actionable tax
              intelligence through high-impact media, interactive events, and
              community-driven platforms.
            </p>
            <Link href="/about" className="text-link">
              About The Institution <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="services-content content-width">
        <div className="services-section-heading">
          <div>
            <p className="section-eyebrow">Core Activities</p>
            <h2>Five connected ways to learn.</h2>
          </div>
          <p>
            Explore the areas through which we create opportunities for clearer
            tax understanding and informed professional exchange.
          </p>
        </div>
        <ServicePillars />
      </section>
      <section className="services-contact">
        <div className="content-width services-contact-inner">
          <div>
            <p className="section-eyebrow">Work with TCC</p>
            <h2>Have an educational or institutional enquiry?</h2>
          </div>
          <Link href="/contact" className="primary-link">
            Contact the team <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}