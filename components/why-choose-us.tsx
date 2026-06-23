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
  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      {/* Brand accent bloom */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-10 pointer-events-none -translate-y-1/4 translate-x-1/4"
        style={{ backgroundColor: "var(--brand)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header — split layout */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
              style={{ color: "var(--brand)" }}
            >
              Why Best Choice Landscaping & Masonry
            </span>
            <h2
              className="font-serif font-bold text-white text-balance leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Built on Trust.<br />Proven by Results.
            </h2>
          </div>
          <p className="text-white/50 text-base leading-relaxed max-w-sm">
            We don&apos;t just maintain properties — we build lasting relationships with homeowners across Greater Philadelphia.
          </p>
        </div>

        {/* Cards — 2-col on tablet, 3-col on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-3xl overflow-hidden">
          {BUSINESS_CONFIG.whyUs.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? ShieldCheck;
            return (
              <div
                key={i}
                className="group relative flex flex-col gap-4 p-7 transition-all duration-300 hover:bg-white/[0.04]"
                style={{ backgroundColor: "var(--surface-dark)" }}
              >
                {/* Number + icon row */}
                <div className="flex items-start justify-between">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.2)" }}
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

                <h3 className="font-semibold text-white text-base leading-snug">
                  {item.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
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
