"use client";

import { Phone, Mail, MapPin, Clock, Leaf, Globe, Share2, Star } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      style={{ backgroundColor: "var(--surface-dark)" }}
      aria-label="Site footer"
    >
      {/* Top border accent */}
      <div
        className="h-px"
        style={{ background: "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.4) 50%, transparent 100%)" }}
        aria-hidden="true"
      />

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "var(--brand)" }}
              >
                <Leaf className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-white text-lg">
                {BUSINESS_CONFIG.businessName}
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              {BUSINESS_CONFIG.description}
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {BUSINESS_CONFIG.socialLinks.facebook && (
                <a
                  href={BUSINESS_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {BUSINESS_CONFIG.socialLinks.instagram && (
                <a
                  href={BUSINESS_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-colors"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {BUSINESS_CONFIG.socialLinks.google && (
                <a
                  href={BUSINESS_CONFIG.socialLinks.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Reviews"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-colors"
                >
                  <Star className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {BUSINESS_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {BUSINESS_CONFIG.services.map((s) => (
                <li key={s.title}>
                  <button
                    onClick={() => scrollTo("#services")}
                    className="text-sm text-white/50 hover:text-white transition-colors text-left"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + hours */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${BUSINESS_CONFIG.phone}`}
                  className="flex items-start gap-3 text-sm text-white/50 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--brand)" }} aria-hidden="true" />
                  {BUSINESS_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="flex items-start gap-3 text-sm text-white/50 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--brand)" }} aria-hidden="true" />
                  {BUSINESS_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/50">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--brand)" }} aria-hidden="true" />
                {BUSINESS_CONFIG.address}
              </li>
              <li className="flex items-start gap-3 text-sm text-white/50">
                <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--brand)" }} aria-hidden="true" />
                <div>
                  <p>{BUSINESS_CONFIG.hours.weekdays}</p>
                  <p>{BUSINESS_CONFIG.hours.saturday}</p>
                  <p>{BUSINESS_CONFIG.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25">
            © {year} {BUSINESS_CONFIG.businessName}. All rights reserved. &nbsp;{BUSINESS_CONFIG.license}
          </p>
          <button
            onClick={() => scrollTo("#contact")}
            className="text-xs font-semibold px-5 py-2.5 rounded-xl text-white transition-all duration-200 hover:-translate-y-px hover:shadow-lg active:translate-y-0"
            style={{ backgroundColor: "var(--brand)" }}
          >
            Get a Free Estimate
          </button>
        </div>
      </div>
    </footer>
  );
}
