"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, Leaf } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/75 backdrop-blur-md border-b border-border/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-[68px] lg:h-[76px]">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            aria-label={BUSINESS_CONFIG.businessName}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition-all duration-200 group-hover:scale-105"
              style={{ backgroundColor: "var(--brand)" }}
            >
              <Leaf className="w-[18px] h-[18px] text-white" aria-hidden="true" />
            </div>

            <div className="flex flex-col leading-none">
              <span
                className={`font-bold text-[17px] tracking-tight transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white"
                  }`}
              >
                {BUSINESS_CONFIG.businessName}
              </span>

              <span
                className={`text-[10px] font-medium tracking-widest uppercase transition-colors duration-300 ${scrolled ? "text-muted-foreground" : "text-white/80"
                  }`}
              >
                {BUSINESS_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-1" aria-label="Main navigation">
            {BUSINESS_CONFIG.navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-sm font-medium px-3.5 py-2 rounded-lg transition-all duration-200 hover:opacity-100 ${scrolled
                  ? "text-foreground/70 hover:text-foreground hover:bg-muted"
                  : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            className="hidden lg:inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap text-[13px] font-semibold leading-none px-4 py-2.5 rounded-xl text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:-translate-y-px active:translate-y-0 active:shadow-none"
            style={{
              backgroundColor: "var(--brand)",
              boxShadow: "var(--shadow-brand)",
            }}
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {BUSINESS_CONFIG.phone}
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2.5 rounded-xl transition-colors ${scrolled
              ? "text-foreground hover:bg-muted"
              : "text-white hover:bg-white/10"
              }`}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          } bg-white/98 backdrop-blur-xl border-b border-border`}
      >
        <nav
          className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {BUSINESS_CONFIG.navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-left text-[15px] font-medium text-foreground/80 py-3 px-4 rounded-xl hover:bg-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </button>
          ))}

          <div className="pt-4 mt-3 border-t border-border">
            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold py-3.5 rounded-xl text-white"
              style={{ backgroundColor: "var(--brand)" }}
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              Call {BUSINESS_CONFIG.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}