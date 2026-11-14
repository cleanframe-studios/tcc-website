import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Calculator, Radio } from "lucide-react";
import AnniversarySection from "@/app/components/AnniversarySection";
import AnimatedCounter from "@/app/components/AnimatedCounter";
import HeroCursor from "@/app/components/HeroCursor";
import HomeHeroBackground from "@/app/components/HomeHeroBackground";
import InsightHourCarousel from "@/app/components/InsightHourCarousel";
import ServicePillars from "@/app/components/ServicePillars";
import SpeakerGallery from "@/app/components/SpeakerGallery";

export const metadata: Metadata = {
  title: {
    absolute: "Tax Clinic Corner | Fiscal Intelligence & Policy Education",
  },
  description:
    "Tax Clinic Corner advances Nigerian tax culture through clear public education, fiscal intelligence, resources, and professional discourse.",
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
    title: "Resources",
    description:
      "Download verified statutory acts, federal government guidelines, and access official portals for all state internal revenue services across Nigeria.",
    href: "/resources",
    label: "Resources",
    Icon: BookOpen,
  },
  {
    number: "02",
    title: "Calculator",
    description: "Quick 2026 tax estimates for individuals and businesses.",
    href: "/calculator",
    label: "Calculator",
    Icon: Calculator,
  },
  {
    number: "03",
    title: "TCC Insight Hour",
    description: "Explore our past educational sessions",
    href: "#insight-hour",
    label: "TCC Insight Hour",
    Icon: Radio,
  },
];

export default function Home() {
  return (
    <main className="home-page relative min-h-screen">
      <HeroCursor />
      <HomeHeroBackground />

      <section
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-12 pt-7 text-center"
        aria-labelledby="home-title"
      >
        <span className="shimmer-brand animate-fade-in-up mb-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
          Tax Clinic Corner
        </span>
        <h1
          id="home-title"
          className="animate-fade-in-up animation-delay-200 mb-8 text-5xl font-extrabold tracking-tight text-white opacity-0 drop-shadow-2xl [animation-fill-mode:forwards] md:text-7xl"
        >
          Master Tax Compliance <br /> with Clarity.
        </h1>
        <p className="animate-fade-in-up animation-delay-400 mb-12 max-w-2xl text-lg leading-relaxed text-blue-50 opacity-0 drop-shadow-md [animation-fill-mode:forwards] md:text-xl">
          Professional tax education and regulatory guidance designed for the
          modern business landscape.
        </p>
        <div
          className="animate-fade-in-up flex flex-col gap-6 opacity-0 [animation-fill-mode:forwards] sm:flex-row"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="https://forms.gle/gVJT1HFsKJQW8dtc6"
            target="_blank"
            rel="noopener noreferrer"
            className="tcc-control btn-shine rounded-full bg-white px-10 py-4 text-center text-base font-bold text-blue-900 shadow-xl hover:bg-linear-to-r hover:from-blue-800 hover:to-blue-900 hover:text-white"
          >
            Join the Clinic
          </a>
          <Link
            href="/about"
            className="tcc-control btn-shine rounded-full border-2 border-white bg-transparent px-10 py-4 text-center text-base font-bold text-white hover:border-blue-200 hover:bg-white/15"
          >
            Learn More
          </Link>
          <a
            href="#anniversary"
            className="tcc-control rounded-full border border-amber-300/70 bg-white/10 px-8 py-4 text-center text-base font-bold text-white hover:bg-amber-300 hover:text-blue-950"
          >
            TCC @ 1
          </a>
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

      <section className="home-about-section" aria-labelledby="home-about-title">
        <div className="home-about-panel">
          <h2 id="home-about-title">About The Institution</h2>
          <p className="home-about-title">Defining Fiscal Intelligence</p>
          <p>
            Tax Clinic Corner is a national think-tank dedicated to the
            modernization and simplification of the Nigerian tax landscape
            through authoritative insights. We lead by the law, ensuring every
            strategy provided is rooted in absolute fiscal compliance and
            integrity.
          </p>
        </div>
      </section>

      <section
        id="insight-hour"
        className="home-insight-section"
        aria-labelledby="insight-hour-title"
      >
        <div className="home-section-heading home-insight-heading">
          <div>
            <h2 id="insight-hour-title">TCC Insight Hour</h2>
            <p className="home-section-intro">
              Explore our past educational sessions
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
          <p className="home-kicker">Core Activities</p>
          <h2 id="home-pillars-title">Bridging the Knowledge Gap</h2>
          <p>
            Explore how TCC Educational Media delivers actionable tax
            intelligence through high-impact media, interactive events, and
            community-driven platforms.
          </p>
          <Link href="/services" className="home-text-link">
            Core Activities <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <ServicePillars compact />
      </section>

      <section className="home-community-section" aria-labelledby="community-title">
        <div className="home-community-copy">
          <h2 id="community-title">The Elite Network</h2>
          <p>
            Join our exclusive WhatsApp community. It is the premier space to
            ask complex tax questions, network with industry professionals, and
            stay instantly updated on regulatory shifts.
          </p>
          <div className="home-community-counters">
            <AnimatedCounter
              end={15}
              suffix="+"
              label="High-Level Professionals"
              duration={2000}
            />
            <AnimatedCounter
              end={1000}
              suffix="+"
              label="Active Members"
              duration={2500}
            />
          </div>
          <a
            href="https://forms.gle/gVJT1HFsKJQW8dtc6"
            target="_blank"
            rel="noopener noreferrer"
            className="home-community-action"
          >
            Apply to Join the Community <ArrowRight aria-hidden="true" size={17} />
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
