"use client";

import {
  Leaf,
  Layers,
  Hammer,
  Fence,
  Droplets,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

const ICON_MAP: Record<string, LucideIcon> = {
  Leaf,
  Layers,
  Hammer,
  Fence,
  Droplets,
  Sparkles,
};

export default function Services() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
              style={{ color: "var(--brand)" }}
            >
              What We Do
            </span>
            <h2
              className="font-serif font-bold text-foreground text-balance leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Comprehensive Outdoor Services
            </h2>
          </div>
          <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
            From routine lawn care to custom masonry masterpieces — every aspect of your outdoor space, handled with precision.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS_CONFIG.services.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? Leaf;
            return (
              <div
                key={i}
                className="group relative flex flex-col rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 bg-white shadow-card hover:shadow-card-hover"
                onClick={scrollToContact}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && scrollToContact()}
                aria-label={`Learn more about ${service.title}`}
              >
                <div className="p-7 flex flex-col flex-1">
                  {/* Icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "var(--brand-light)",
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: "var(--brand)" }}
                        aria-hidden="true"
                      />
                    </div>
                    <ArrowRight
                      className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 -translate-x-1"
                      style={{ color: "var(--brand)" }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Title + description */}
                  <h3 className="font-serif text-[1.15rem] font-bold text-foreground mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Benefits */}
                  <ul className="mt-auto space-y-2 pt-5 border-t border-border">
                    {service.benefits.map((b, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm text-foreground/70">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--brand)" }}
                          aria-hidden="true"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group"
          >
            View all services and get a free estimate
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              style={{ color: "var(--brand)" }}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
