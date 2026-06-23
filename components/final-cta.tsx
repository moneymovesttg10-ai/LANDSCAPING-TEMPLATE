"use client";

import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function FinalCTA() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden py-28 lg:py-36"
      style={{ backgroundColor: "var(--surface-dark-2)" }}
    >
      {/* Large brand glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(16,185,129,0.18) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        {/* Pill label */}
        <div
          className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full mb-8"
          style={{ backgroundColor: "rgba(16,185,129,0.12)", color: "var(--brand)", border: "1px solid rgba(16,185,129,0.2)" }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--brand)" }}
            aria-hidden="true"
          />
          Free Estimates · No Obligation
        </div>

        <h2
          className="font-serif font-bold text-white text-balance leading-tight mb-6"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.025em" }}
        >
          Ready to Transform<br className="hidden sm:block" /> Your Property?
        </h2>
        <p className="text-white/50 text-lg max-w-lg mx-auto mb-12 leading-relaxed">
          Our team is ready to turn your outdoor vision into reality. Get your free estimate today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            className="group w-full sm:w-auto flex items-center justify-center gap-2.5 text-base font-semibold px-8 py-4 rounded-2xl text-white transition-all duration-200 hover:-translate-y-px active:translate-y-0"
            style={{ backgroundColor: "var(--brand)", boxShadow: "var(--shadow-brand)" }}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call {BUSINESS_CONFIG.phone}
          </a>
          <button
            onClick={scrollToContact}
            className="group w-full sm:w-auto flex items-center justify-center gap-2.5 text-base font-semibold px-8 py-4 rounded-2xl text-white border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:-translate-y-px active:translate-y-0"
          >
            Request a Free Estimate
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>

        <p className="text-white/25 text-sm mt-10 tracking-wide">
          Free estimates &nbsp;·&nbsp; No pressure &nbsp;·&nbsp; Response within 24 hours
        </p>
      </div>
    </section>
  );
}
