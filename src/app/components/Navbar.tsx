"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuPathname, setMobileMenuPathname] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const mobileMenuOpen = mobileMenuPathname === pathname;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMobileMenuPathname(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuPathname(null);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  const isTransparent = pathname === '/' && !isScrolled;

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Resources', href: '/resources' },
    { name: 'Calculator', href: '/calculator' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 w-full z-50 transition-all duration-300 animate-slide-down ${
        !isTransparent 
          ? "bg-white border-b border-slate-200 shadow-sm" 
          : "navbar-glass before:content-[''] before:absolute before:inset-0 before:-z-10 before:bg-white/10 before:backdrop-blur-xl before:border-b before:border-white/20"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <Image src="/tcc_logo.png" alt="Tax Clinic Corner Logo" width={160} height={40} priority className="h-8 sm:h-10 w-auto object-contain" />
          <span 
            className={`text-sm sm:text-xl font-extrabold tracking-tighter transition-colors duration-300 ${
              !isTransparent ? "text-blue-900" : "text-white drop-shadow-md"
            }`}
          >
            TAX CLINIC CORNER.
          </span>
        </Link>

        {/* ==========================================
            DESKTOP NAVIGATION LINKS 
            ========================================== */}
        <div className="hidden md:flex items-center gap-2 text-sm font-bold">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link flex items-center px-4 py-2 rounded-full transition-all duration-200 ${
                  isActive
                    ? (!isTransparent
                        ? "bg-blue-900 text-white shadow-md font-extrabold"
                        : "bg-amber-400 text-slate-900 shadow-lg font-extrabold drop-shadow-[0_0_12px_rgba(251,191,36,0.8)]")
                    : (!isTransparent
                        ? "text-slate-600 hover:text-blue-900 hover:bg-slate-100/60 font-medium"
                        : "text-white hover:text-white hover:bg-white/10 font-medium")
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileMenuPathname(mobileMenuOpen ? null : pathname)}
          className={`nav-menu-toggle md:hidden p-2 rounded-lg transition-colors ${
            !isTransparent ? "text-slate-800" : "text-white"
          }`}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        
      </div>

      {/* Mobile navigation links */}
      <div
        id="mobile-navigation"
        inert={!mobileMenuOpen}
        data-open={mobileMenuOpen}
        className="mobile-nav-panel md:hidden max-h-[80vh] overflow-y-auto"
      >
        <div className="flex flex-col gap-2 py-5 px-6 text-left">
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
                aria-current={isActive ? 'page' : undefined}
                className={`nav-mobile-link px-4 py-3 rounded-xl text-base transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-900 font-extrabold border-l-4 border-blue-900 shadow-sm"
                    : "text-slate-700 font-bold hover:bg-slate-50 hover:text-blue-900"
                }`}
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