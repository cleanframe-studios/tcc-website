"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  {
    name: "About",
    href: "/about",
    preview: {
      title: "About The Institution",
      description:
        "Tax Clinic Corner is a national think-tank dedicated to the modernization and simplification of the Nigerian tax landscape through authoritative insights.",
    },
  },
  {
    name: "Services",
    href: "/services",
    preview: {
      title: "Core Activities",
      description:
        "Explore how TCC Educational Media delivers actionable tax intelligence through high-impact media, interactive events, and community-driven platforms.",
    },
  },
  {
    name: "Resources",
    href: "/resources",
    preview: {
      title: "Official Repository & Portals",
      description:
        "Download verified statutory acts, federal government guidelines, and access official portals for all state internal revenue services across Nigeria.",
    },
  },
  { name: "Calculator", href: "/calculator" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuPathname, setMobileMenuPathname] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const mobileMenuOpen = mobileMenuPathname === pathname;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node))
        setMobileMenuPathname(null);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileMenuPathname(null);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen]);

  const isTransparent = pathname === "/" && !isScrolled;

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className={`tcc-navbar ${isTransparent ? "tcc-navbar-transparent" : ""}`}
    >
      <div className="tcc-navbar-inner">
        <Link href="/" className="tcc-brand" aria-label="Tax Clinic Corner home">
          <Image
            src="/tcc_logo.png"
            alt=""
            width={160}
            height={160}
            priority
            sizes="50px"
          />
          <span>TAX CLINIC CORNER</span>
        </Link>

        <div className="tcc-desktop-nav">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const previewId = `nav-preview-${item.name.toLowerCase()}`;

            return (
              <div className="nav-preview-group" key={item.name}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  aria-describedby={item.preview ? previewId : undefined}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                >
                  {item.name}
                </Link>
                {item.preview && (
                  <div id={previewId} className="nav-preview-panel">
                    <span>{item.preview.title}</span>
                    <p>{item.preview.description}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() =>
            setMobileMenuPathname(mobileMenuOpen ? null : pathname)
          }
          className="nav-menu-toggle"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? (
            <X aria-hidden="true" size={22} />
          ) : (
            <Menu aria-hidden="true" size={22} />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        inert={!mobileMenuOpen}
        data-open={mobileMenuOpen}
        className="mobile-nav-panel"
      >
        <div className="mobile-nav-links">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => {
                  menuButtonRef.current?.focus();
                  setMobileMenuPathname(null);
                }}
                aria-current={isActive ? "page" : undefined}
                className="nav-mobile-link"
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
