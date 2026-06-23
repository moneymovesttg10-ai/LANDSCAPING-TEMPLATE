import { BadgeCheck, Quote } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="w-3.5 h-3.5"
          viewBox="0 0 20 20"
          fill={i < rating ? "#f59e0b" : "rgba(245,158,11,0.2)"}
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  if (!BUSINESS_CONFIG.features.showTestimonials) return null;

  return (
    <section
      id="testimonials"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      {/* Brand accent bloom */}
      <div
        className="absolute bottom-0 left-0 w-[480px] h-[480px] rounded-full blur-[140px] opacity-[0.1] pointer-events-none translate-y-1/3 -translate-x-1/4"
        style={{ backgroundColor: "var(--brand)" }}
        aria-hidden="true"
      />
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
              style={{ color: "var(--brand)" }}
            >
              What Clients Say
            </span>
            <h2
              className="font-serif font-bold text-white text-balance leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              300+ Five-Star Reviews
            </h2>
          </div>
          <p className="text-white/50 text-base leading-relaxed max-w-sm">
            Don&apos;t take our word for it — here&apos;s what homeowners across Greater Philadelphia say.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS_CONFIG.testimonials.map((t, i) => (
            <article
              key={i}
              className="group relative flex flex-col gap-5 rounded-3xl p-7 border border-white/[0.08] bg-white/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.05] hover:border-white/[0.14]"
            >
              {/* Hover brand ring */}
              <div
                className="absolute inset-0 rounded-3xl ring-2 ring-inset opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ "--tw-ring-color": "rgba(16,185,129,0.25)" } as React.CSSProperties}
                aria-hidden="true"
              />

              {/* Quote icon */}
              <Quote
                className="w-8 h-8 opacity-15 absolute top-6 right-6"
                style={{ color: "var(--brand)" }}
                aria-hidden="true"
              />

              {/* Stars */}
              <Stars rating={t.rating} />

              {/* Quote text */}
              <blockquote className="text-white/70 text-sm leading-[1.7] flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Author row */}
              <footer className="flex items-center justify-between pt-5 border-t border-white/[0.08]">
                <div className="flex items-center gap-3">
                  {/* Avatar initial */}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{
                      backgroundColor: "rgba(16,185,129,0.15)",
                      border: "1px solid rgba(16,185,129,0.25)",
                    }}
                    aria-hidden="true"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight">{t.name}</p>
                    <p className="text-white/40 text-xs mt-0.5">{t.location}</p>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest rounded-full px-2.5 py-1"
                  style={{
                    backgroundColor: "rgba(16,185,129,0.12)",
                    color: "var(--brand)",
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}
                >
                  <BadgeCheck className="w-3 h-3" aria-hidden="true" />
                  Verified
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
