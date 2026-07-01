"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Users,
  BadgeDollarSign,
  Award,
  Gem,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Users,
  BadgeDollarSign,
  Award,
  Gem,
  ThumbsUp,
};

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark-2)" }}
    >
      {/* Ambient light — fades in on scroll reveal */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          background:
            "radial-gradient(ellipse 70% 55% at 50% -10%, rgba(16, 185, 129, 0.1) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header — split layout */}
        <div
          className={`scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16${isVisible ? " is-visible" : ""}`}
        >
          <div className="max-w-xl">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
              style={{ color: "var(--brand)" }}
            >
              Why Best Choice Landscaping & Masonry
            </span>
            <h2
              className="font-serif font-bold text-foreground text-balance leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Built on Trust.<br />Proven by Results.
            </h2>
          </div>
          <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
            We don&apos;t just maintain properties — we build lasting relationships with homeowners across Greater Philadelphia.
          </p>
        </div>

        {/* Cards — 2-col on tablet, 3-col on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS_CONFIG.whyUs.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? ShieldCheck;
            return (
              <div
                key={i}
                className={`scroll-reveal-card group relative flex flex-col gap-4 p-7 rounded-3xl bg-white/85 shadow-card ring-1 ring-transparent hover:bg-white hover:shadow-card-hover hover:ring-brand/15${isVisible ? " is-visible" : ""}`}
                style={{ transitionDelay: isVisible ? `${180 + i * 90}ms` : undefined }}
              >
                {/* Number + icon row */}
                <div className="flex items-start justify-between">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: "var(--brand-light)" }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "var(--brand)" }}
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className="font-serif text-4xl font-bold opacity-10 group-hover:opacity-20 transition-opacity select-none"
                    style={{ color: "var(--brand)" }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-semibold text-foreground/90 group-hover:text-foreground text-base leading-snug transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground/90 group-hover:text-muted-foreground text-sm leading-relaxed transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
