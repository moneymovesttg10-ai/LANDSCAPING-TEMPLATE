"use client";

import { ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function Process() {
  if (!BUSINESS_CONFIG.features.showProcess) return null;

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      {/* Background dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      {/* Brand accent bloom */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-[0.08] pointer-events-none"
        style={{ backgroundColor: "var(--brand)" }}
        aria-hidden="true"
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--brand) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
            style={{ color: "var(--brand)" }}
          >
            How It Works
          </span>
          <h2
            className="font-serif font-bold text-white text-balance leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
          >
            Simple. Transparent. Stress-Free.
          </h2>
          <p className="text-white/45 text-sm leading-relaxed">
            Three easy steps from first call to a finished yard you&apos;ll love.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {BUSINESS_CONFIG.process.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector arrow between cards (desktop) */}
              {i < BUSINESS_CONFIG.process.length - 1 && (
                <div
                  className="hidden md:flex absolute top-[2.25rem] -right-3 z-10 items-center justify-center w-6 h-6"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4" style={{ color: "rgba(16,185,129,0.4)" }} />
                </div>
              )}

              <div className="flex flex-col h-full rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.05] hover:border-white/[0.14]">
                {/* Step number — large, decorative */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="font-serif font-bold text-5xl leading-none opacity-20"
                    style={{ color: "var(--brand)" }}
                    aria-hidden="true"
                  >
                    {step.step}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{
                      backgroundColor: "var(--brand)",
                      boxShadow: "0 0 20px rgba(16,185,129,0.35)",
                    }}
                  >
                    {i + 1}
                  </div>
                </div>

                <h3 className="font-serif text-lg font-bold text-white mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2.5 text-sm font-semibold px-8 py-4 rounded-2xl text-white transition-all duration-200 hover:-translate-y-px hover:shadow-lg active:translate-y-0"
            style={{ backgroundColor: "var(--brand)", boxShadow: "var(--shadow-brand)" }}
          >
            Start Your Project Today
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <p className="text-white/25 text-xs mt-5 tracking-wide">
            Free on-site estimates · No obligation · Response within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}
