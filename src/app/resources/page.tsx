"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  Building2,
  Search,
  X,
} from "lucide-react";
import FaqSection from "./FaqSection";

const documents = [
  {
    code: "NTAA",
    name: "Nigerian Tax Administration Act 2025",
    file: "/documents/NTAA.pdf",
  },
  {
    code: "NTA",
    name: "Nigeria Tax Act 2025",
    file: "/documents/NTA.pdf",
  },
  {
    code: "JRB",
    name: "Joint Revenue Board Establishment Act 2025",
    file: "/documents/JTB.pdf",
  },
  {
    code: "NRS",
    name: "Nigeria Revenue Service Establishment Act 2025",
    file: "/documents/NRS.pdf",
  },
];

const stateIRS = [
  { state: "Abia State", name: "Abia State Internal Revenue Service", url: "https://abiairs.gov.ng" },
  { state: "Adamawa State", name: "Adamawa State Internal Revenue Service", url: "https://ad-irs.adamawastate.gov.ng" },
  { state: "Akwa Ibom State", name: "Akwa Ibom State Internal Revenue Service", url: "https://akirs.ak.gov.ng" },
  { state: "Anambra State", name: "Anambra State Internal Revenue Service", url: "https://services.an.gov.ng" },
  { state: "Bauchi State", name: "Bauchi State Internal Revenue Service", url: "https://birs.bu.gov.ng" },
  { state: "Bayelsa State", name: "Bayelsa State Internal Revenue Service", url: "https://bir.by.gov.ng" },
  { state: "Benue State", name: "Benue State Internal Revenue Service", url: "https://birs.be.gov.ng" },
  { state: "Borno State", name: "Borno State Internal Revenue Service", url: "https://birs.bo.gov.ng" },
  { state: "Cross River State", name: "Cross River State Internal Revenue Service", url: "https://crirs.crossriverstate.gov.ng" },
  { state: "Delta State", name: "Delta State Internal Revenue Service", url: "https://deltairs.com" },
  { state: "Ebonyi State", name: "Ebonyi State Internal Revenue Service", url: "https://ebsirs.eb.gov.ng" },
  { state: "Edo State", name: "Edo State Internal Revenue Service", url: "https://eirs.gov.ng" },
  { state: "Ekiti State", name: "Ekiti State Internal Revenue Service", url: "https://irs.ekitistate.gov.ng" },
  { state: "Enugu State", name: "Enugu State Internal Revenue Service", url: "https://irs.en.gov.ng" },
  { state: "FCT, Abuja", name: "Federal Capital Territory Internal Revenue Service", url: "https://fctirs.gov.ng" },
  { state: "Gombe State", name: "Gombe State Internal Revenue Service", url: "https://irs.gm.gov.ng" },
  { state: "Imo State", name: "Imo State Internal Revenue Service", url: "https://www.iirs.im.gov.ng" },
  { state: "Jigawa State", name: "Jigawa State Internal Revenue Service", url: "https://jsirs.org.ng" },
  { state: "Kaduna State", name: "Kaduna State Internal Revenue Service", url: "https://kadirs.kdsg.gov.ng" },
  { state: "Kano State", name: "Kano State Internal Revenue Service", url: "https://kirs.gov.ng" },
  { state: "Katsina State", name: "Katsina State Internal Revenue Service", url: "https://irs.kt.gov.ng" },
  { state: "Kebbi State", name: "Kebbi State Internal Revenue Service", url: "https://irs.kb.gov.ng" },
  { state: "Kogi State", name: "Kogi State Internal Revenue Service", url: "https://irs.kg.gov.ng" },
  { state: "Kwara State", name: "Kwara State Internal Revenue Service", url: "https://irs.kw.gov.ng" },
  { state: "Lagos State", name: "Lagos State Internal Revenue Service (LIRS)", url: "https://lirs.net" },
  { state: "Nasarawa State", name: "Nasarawa State Internal Revenue Service", url: "https://irs.na.gov.ng" },
  { state: "Niger State", name: "Niger State Internal Revenue Service", url: "https://ngsirs.gov.ng" },
  { state: "Ogun State", name: "Ogun State Internal Revenue Service", url: "https://www.ogunstaterevenue.com" },
  { state: "Ondo State", name: "Ondo State Internal Revenue Service", url: "https://odirs.ng" },
  { state: "Osun State", name: "Osun State Internal Revenue Service", url: "https://www.oirs.ng" },
  { state: "Oyo State", name: "Oyo State Internal Revenue Service", url: "https://bir.oyostate.gov.ng" },
  { state: "Plateau State", name: "Plateau State Internal Revenue Service", url: "https://www.psirs.gov.ng" },
  { state: "Rivers State", name: "Rivers State Internal Revenue Service", url: "https://riversbirs.gov.ng" },
  { state: "Sokoto State", name: "Sokoto State Internal Revenue Service", url: "https://irs.sk.gov.ng" },
  { state: "Taraba State", name: "Taraba State Internal Revenue Service", url: "https://tarababir.gov.ng" },
  { state: "Yobe State", name: "Yobe State Internal Revenue Service", url: "https://irs.yb.gov.ng" },
  { state: "Zamfara State", name: "Zamfara State Internal Revenue Service", url: "https://irs.zm.gov.ng" },
];

const searchableText = (value: string) => value.trim().toLocaleLowerCase();

export default function ResourcesPage() {
  const [documentQuery, setDocumentQuery] = useState("");
  const [stateQuery, setStateQuery] = useState("");
  const [activeSection, setActiveSection] = useState("tax-acts");
  const normalizedDocumentQuery = searchableText(documentQuery);
  const normalizedStateQuery = searchableText(stateQuery);

  const filteredDocuments = useMemo(
    () =>
      documents.filter((document) =>
        searchableText(`${document.code} ${document.name}`).includes(
          normalizedDocumentQuery,
        ),
      ),
    [normalizedDocumentQuery],
  );
  const filteredStates = useMemo(
    () =>
      stateIRS.filter((item) =>
        searchableText(`${item.state} ${item.name} ${item.url}`).includes(
          normalizedStateQuery,
        ),
      ),
    [normalizedStateQuery],
  );

  useEffect(() => {
    const sectionIds = ["tax-acts", "state-directory", "faq"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="knowledge-page">
      <section className="knowledge-hero">
        <div className="content-width knowledge-hero-inner">
          <div className="knowledge-hero-copy">
            <p className="section-eyebrow">Official Repository &amp; Portals</p>
            <h1>Statutes, Circulars &amp; State Revenue Directories.</h1>
            <p>
              Download verified statutory acts, federal government guidelines,
              and access official portals for all state internal revenue
              services across Nigeria.
            </p>
          </div>
        </div>
        <nav className="knowledge-section-nav" aria-label="Knowledge Centre sections">
          <div className="content-width">
            <a
              href="#tax-acts"
              aria-current={activeSection === "tax-acts" ? "location" : undefined}
            >
              Statutes &amp; Guidelines
            </a>
            <a
              href="#state-directory"
              aria-current={
                activeSection === "state-directory" ? "location" : undefined
              }
            >
              State IRS &amp; FCT
            </a>
            <a
              href="#faq"
              aria-current={activeSection === "faq" ? "location" : undefined}
            >
              Frequently Asked Questions
            </a>
          </div>
        </nav>
      </section>

      <section
        id="tax-acts"
        className="knowledge-section content-width"
        aria-labelledby="knowledge-documents-title"
      >
        <div className="knowledge-section-heading">
          <div>
            <p className="section-eyebrow">Primary legislation</p>
            <h2 id="knowledge-documents-title">Statutes &amp; Federal Guidelines</h2>
          </div>
          <span className="knowledge-result-count">
            {filteredDocuments.length} of {documents.length} documents
          </span>
        </div>
        <div className="knowledge-search-wrap knowledge-search-wrap-inline">
          <label htmlFor="documents-search">Search documents</label>
          <div className="knowledge-search">
            <Search aria-hidden="true" size={19} />
            <input
              id="documents-search"
              type="search"
              placeholder="Search Acts by title or abbreviation"
              value={documentQuery}
              onChange={(event) => setDocumentQuery(event.target.value)}
            />
            {documentQuery && (
              <button
                type="button"
                aria-label="Clear document search"
                onClick={() => setDocumentQuery("")}
              >
                <X aria-hidden="true" size={18} />
              </button>
            )}
          </div>
        </div>
        {filteredDocuments.length ? (
          <ul className="knowledge-document-grid">
            {filteredDocuments.map((document) => (
              <li className="knowledge-document-card" key={document.code}>
                <BookOpen className="knowledge-document-icon" aria-hidden="true" size={19} />
                <span className="knowledge-document-code">{document.code}</span>
                <h3>{document.name}</h3>
                <a href={document.file} download>
                  Download PDF <ArrowDownToLine aria-hidden="true" size={16} />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="knowledge-empty">
            No documents match “{documentQuery}”. Try a different search term.
          </p>
        )}
      </section>

      <section
        id="state-directory"
        className="knowledge-directory"
        aria-labelledby="knowledge-directory-title"
      >
        <div className="content-width">
          <div className="knowledge-section-heading">
            <div>
              <p className="section-eyebrow">Official portals</p>
              <h2 id="knowledge-directory-title">
                State Internal Revenue Services (SIRS) &amp; FCT
              </h2>
            </div>
            <span className="knowledge-result-count">
              {filteredStates.length} of {stateIRS.length} portals
            </span>
          </div>
          <p className="knowledge-directory-intro">
            Browse the 36 states and the Federal Capital Territory. Links open
            the published revenue service websites in a new tab.
          </p>
          <div className="knowledge-search-wrap knowledge-search-wrap-inline">
            <label htmlFor="state-search">Search State IRS &amp; FCT</label>
            <div className="knowledge-search">
              <Search aria-hidden="true" size={19} />
              <input
                id="state-search"
                type="search"
                placeholder="Search by state, service or website"
                value={stateQuery}
                onChange={(event) => setStateQuery(event.target.value)}
              />
              {stateQuery && (
                <button
                  type="button"
                  aria-label="Clear State IRS search"
                  onClick={() => setStateQuery("")}
                >
                  <X aria-hidden="true" size={18} />
                </button>
              )}
            </div>
          </div>
          {filteredStates.length ? (
            <ul className="knowledge-state-grid">
              {filteredStates.map((item) => (
                <li key={item.state}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="knowledge-state-icon">
                      <Building2 aria-hidden="true" size={18} />
                    </span>
                    <span className="knowledge-state-copy">
                      <span>{item.state}</span>
                      <strong>{item.name}</strong>
                    </span>
                    <ArrowUpRight
                      className="knowledge-state-arrow"
                      aria-hidden="true"
                      size={17}
                    />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="knowledge-empty">
              No state or FCT portal matches “{stateQuery}”. Try another search
              term.
            </p>
          )}
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
