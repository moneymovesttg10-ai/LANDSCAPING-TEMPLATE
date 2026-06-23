"use client";

import Image from "next/image";
import { Phone, ChevronDown, Star, ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-end overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image — full bleed, parallax-ready */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={BUSINESS_CONFIG.hero.backgroundImage}
          alt=""
          fill
          priority
          className="object-cover object-center scale-100"
          sizes="100vw"
        />
      </div>

      {/* Multi-layer overlay: depth + brand accent */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to top, rgba(11,15,20,0.97) 0%, rgba(11,15,20,0.75) 45%, rgba(11,15,20,0.35) 75%, rgba(11,15,20,0.15) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Subtle brand color bloom at bottom-left */}
      <div
        className="absolute bottom-0 left-0 z-[1] w-[600px] h-[400px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ backgroundColor: "var(--brand-dark)" }}
        aria-hidden="true"
      />

      {/* Content — anchored to bottom for dramatic feel */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-20 lg:pb-28 pt-40">
        <div className="max-w-3xl">

          {/* Star rating pill */}
          <div className="inline-flex items-center gap-2.5 mb-7">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
              ))}
            </div>
            <span className="text-white/90 text-sm font-medium">
              Rated 4.3 by 30+ homeowners
            </span>
            <span className="hidden sm:inline-block w-px h-3.5 bg-white/20" aria-hidden="true" />
            <span className="hidden sm:inline text-white/50 text-xs">Greater Philadelphia</span>
          </div>

          {/* Main headline — large, editorial */}
          <h1
  className="font-serif font-medium text-white mb-6 leading-[1.2] w-full max-w-5xl"
  style={{
    fontSize: "clamp(2.25rem, 5.2vw, 4.25rem)", // Lowered the max size so more words fit per line
    textShadow: "0 4px 40px rgba(0,0,0,0.4)",
    letterSpacing: "0.01em",                 // Opened up the spacing slightly to let it stretch
  }}
>
            {BUSINESS_CONFIG.hero.headline}
          </h1>

          {/* Sub */}
          <p className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-xl mb-10 text-pretty">
            {BUSINESS_CONFIG.hero.subheadline}
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
            <button
              onClick={() => scrollTo("#contact")}
              className="group flex items-center gap-2.5 text-base font-semibold px-7 py-4 rounded-2xl text-white transition-all duration-200 hover:-translate-y-px hover:shadow-2xl active:translate-y-0"
              style={{ backgroundColor: "var(--brand)", boxShadow: "var(--shadow-brand)" }}
            >
              {BUSINESS_CONFIG.hero.primaryCTA}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button
              onClick={() => scrollTo("#gallery")}
              className="flex items-center gap-2.5 text-base font-semibold px-7 py-4 rounded-2xl text-white/90 border border-white/20 bg-white/8 backdrop-blur-sm transition-all duration-200 hover:bg-white/15 hover:border-white/35 hover:text-white"
            >
              {BUSINESS_CONFIG.hero.secondaryCTA}
            </button>
          </div>

          {/* Trust indicators row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {BUSINESS_CONFIG.hero.trustIndicators.map((item, i) => (
              <span key={item} className="flex items-center gap-2 text-sm text-white/55">
                {i > 0 && <span className="w-px h-3 bg-white/20" aria-hidden="true" />}
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: "var(--brand)" }}
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
            <span className="w-px h-3 bg-white/20 hidden sm:block" aria-hidden="true" />
            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="flex items-center gap-1.5 text-sm text-white/55 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-semibold text-white/80">{BUSINESS_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollTo("#trust")}
        className="absolute bottom-8 right-8 sm:right-10 flex flex-col items-center gap-1.5 text-white/30 hover:text-white/70 transition-colors group"
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
}
