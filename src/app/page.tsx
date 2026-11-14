import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowRight, BookOpen, Calculator, Radio } from "lucide-react";
import AnniversarySection from "@/app/components/AnniversarySection";
import InsightHourCarousel from "@/app/components/InsightHourCarousel";
import ServicePillars from "@/app/components/ServicePillars";
import SpeakerGallery from "@/app/components/SpeakerGallery";

export const metadata: Metadata = {
  title: {
    absolute: "Tax Clinic Corner | Nigerian Tax Education",
  },
  description:
    "Tax Clinic Corner advances Nigerian tax culture through educational media, tax policy research, capacity building, events and public learning.",
};

const speakers = [
  { name: "Dr. Tolu Adegbie", title: "Former Exec. Chairman", role: "ODIRS", image: "/speakers/2.png" },
  { name: "Toluwalogo Odutayo", title: "Partner", role: "Deloitte", image: "/speakers/1.png" },
  { name: "Mallam Haruna Yahaya", title: "61st President", role: "ICAN", image: "/speakers/3.png" },
  { name: "Mr. Segun Tijani", title: "Head, HNWI Unit", role: "LIRS", image: "/speakers/4.png" },
  { name: "Dr. Oluwashola Ganiyu", title: "Managing Partner", role: "KJB Professional Services", image: "/speakers/5.png" },
  { name: "Amb. O. Ogunsanya", title: "Tax Official", role: "Ekiti State IRS", image: "/speakers/6.png" },
  { name: "Mr. Olumide E. Bewaji", title: "Tax Professional", role: "AIS Professional Services", image: "/speakers/7.png" },
  { name: "Prof. A. Adedokun", title: "Professor of Accounting", role: "Yavapai College, USA", image: "/speakers/8.png" },
  { name: "Mr. Samuel Agbeluyi", title: "16th President", role: "CITN", image: "/speakers/9.png" },
  { name: "Prof. Ishola Akintoye", title: "Prof. of Accounting", role: "Strategic Financial Mgt.", image: "/speakers/10.png" },
  { name: "Prof. Godwin Oyedokun", title: "Professor of Accounting", role: "Lead City University", image: "/speakers/11.png" },
  { name: "Dr. Zaid Abubakar", title: "Executive Chairman", role: "Kano State IRS", image: "/speakers/12.png" },
  { name: "Dr. Razak Jaiyeola", title: "54th President", role: "ICAN", image: "/speakers/13.png" },
  { name: "Mr. Olufemi Olarinde", title: "Head of Fiscal Reforms", role: "NRS", image: "/speakers/14.png" },
  { name: "Dr. John C. Nwabueze", title: "Chief Executive", role: "Nigeria Tax Ombud", image: "/speakers/15.png" },
  { name: "Dr. Mark Abani", title: "Coordinating Dean", role: "CITN", image: "/speakers/16.png" },
  { name: "Mr. Nosa Uwaifo", title: "Subject Matter Expert", role: "NRS", image: "/speakers/17.png" },
  { name: "Dr. Oladeji Akinyele", title: "CEO", role: "CSDC Consulting Nigeria", image: "/speakers/18.png" },
];

const quickLinks = [
  {
    number: "01",
    title: "Tax Knowledge Centre",
    description: "Acts, revenue portals and practical answers.",
    href: "/resources",
    label: "Browse tax resources",
    Icon: BookOpen,
  },
  {
    number: "02",
    title: "Nigeria Tax Calculator",
    description: "Explore estimates for personal tax, VAT and companies.",
    href: "/calculator",
    label: "Open the calculator",
    Icon: Calculator,
  },
  {
    number: "03",
    title: "TCC Insight Hour",
    description: "Learn through TCC's educational media sessions.",
    href: "#insight-hour",
    label: "Explore Insight Hour",
    Icon: Radio,
  },
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <p className="home-eyebrow">
              <span aria-hidden="true" />
              TCC Educational Media Ltd
            </p>
            <h1 id="home-title">Tax knowledge for a changing Nigeria.</h1>
            <p className="home-hero-description">
              We make Nigerian tax policy clearer through educational media,
              research, capacity building and public learning.
            </p>
            <div className="home-hero-actions">
              <Link href="/resources" className="home-primary-action">
                Explore the Knowledge Centre
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <a href="#insight-hour" className="home-secondary-action">
                Explore Insight Hour
              </a>
            </div>
            <p className="home-hero-note">
              Educational media. Clear information. Nigerian context.
            </p>
          </div>

          <div className="home-hero-visual">
            <div className="home-hero-image">
              <Image
                src="/nrs.jpg"
                alt="Modern institutional office building"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="home-hero-image-shade" />
              <div className="home-hero-image-label">
                <span>PUBLIC LEARNING</span>
                <span>NIGERIAN TAX POLICY</span>
              </div>
            </div>
            <div className="home-hero-caption">
              <span className="home-caption-index">01 / TCC</span>
              <span>Clarity begins with understanding.</span>
            </div>
            <a href="#quick-access" className="home-scroll-cue">
              <span>Explore TCC</span>
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="quick-access"
        className="home-quick-access"
        aria-labelledby="quick-access-title"
      >
        <div className="home-section-heading home-quick-heading">
          <p className="home-kicker">Start here</p>
          <h2 id="quick-access-title">A clearer place to begin.</h2>
        </div>
        <div className="home-quick-grid">
          {quickLinks.map(({ number, title, description, href, label, Icon }) => (
            <Link
              href={href}
              key={number}
              className="home-quick-link"
              aria-label={`${label}: ${description}`}
            >
              <span className="home-quick-topline">
                <span>{number}</span>
                <Icon aria-hidden="true" size={22} />
              </span>
              <span className="home-quick-title">{title}</span>
              <span className="home-quick-description">{description}</span>
              <ArrowRight aria-hidden="true" className="home-quick-arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>

      <AnniversarySection />

      <section
        id="insight-hour"
        className="home-insight-section"
        aria-labelledby="insight-hour-title"
      >
        <div className="home-section-heading home-insight-heading">
          <div>
            <p className="home-kicker">TCC educational media</p>
            <h2 id="insight-hour-title">TCC Insight Hour</h2>
            <p className="home-section-intro">
              A curated look at TCC’s tax education sessions and conversations.
            </p>
          </div>
          <span className="home-editorial-mark" aria-hidden="true">
            INSIGHT
            <br />
            / HOUR
          </span>
        </div>
        <InsightHourCarousel />
      </section>

      <SpeakerGallery speakers={speakers} />

      <section className="home-pillars-section" aria-labelledby="home-pillars-title">
        <div className="home-pillars-intro">
          <p className="home-kicker">What we do</p>
          <h2 id="home-pillars-title">Five ways we make tax clearer.</h2>
          <p>
            TCC works across education, media, research and community learning.
          </p>
          <Link href="/services" className="home-text-link">
            Explore all five pillars <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <ServicePillars compact />
      </section>

      <section className="home-community-section" aria-labelledby="community-title">
        <div className="home-community-copy">
          <p className="home-kicker">Learn with the community</p>
          <h2 id="community-title">Tax clarity grows when we learn together.</h2>
          <p>
            Join TCC’s learning community for educational sessions, public
            resources and discussion around Nigeria’s changing tax landscape.
          </p>
          <a
            href="https://forms.gle/gVJT1HFsKJQW8dtc6"
            target="_blank"
            rel="noopener noreferrer"
            className="home-community-action"
          >
            Join the TCC community <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>
        <div className="home-community-art" aria-hidden="true">
          <span className="home-community-orbit home-community-orbit-one" />
          <span className="home-community-orbit home-community-orbit-two" />
          <span className="home-community-letter">TCC</span>
          <span className="home-community-caption">CLARITY · COMMUNITY · COMPLIANCE</span>
        </div>
      </section>
    </main>
  );
}
