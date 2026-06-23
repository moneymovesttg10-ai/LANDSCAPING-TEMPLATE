import { MapPin, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function ServiceAreas() {
  if (!BUSINESS_CONFIG.features.showServiceAreas) return null;

  return (
    <section
      id="areas"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark-2)" }}
    >
      {/* Brand accent bloom */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.1] pointer-events-none -translate-y-1/3 translate-x-1/4"
        style={{ backgroundColor: "var(--brand)" }}
        aria-hidden="true"
      />
      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent 0%, var(--brand) 50%, transparent 100%)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-start">

          {/* Left: copy */}
          <div className="lg:sticky lg:top-28">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
              style={{ color: "var(--brand)" }}
            >
              Where We Work
            </span>
            <h2
              className="font-serif font-bold text-white text-balance leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Proudly Serving Greater Philadelphia
            </h2>
            <p className="text-white/50 leading-relaxed mb-4 text-[15px]">
              We&apos;re a local company — our crews live and work in the same communities we serve.
            </p>
            <p className="text-white/50 leading-relaxed mb-8 text-[15px]">
              Not sure if we cover your area? Call us — if we can&apos;t help, we&apos;ll point you to someone who can.
            </p>

            {/* Location badge */}
            <div
              className="inline-flex items-center gap-2.5 text-sm font-semibold px-4 py-2.5 rounded-xl"
              style={{
                backgroundColor: "rgba(16,185,129,0.12)",
                color: "var(--brand)",
                border: "1px solid rgba(16,185,129,0.2)",
              }}
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Based in Philadelphia, PA
            </div>

            {/* Call CTA */}
            <div className="mt-6">
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BUSINESS_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Right: area grid */}
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {BUSINESS_CONFIG.serviceAreas.map((area) => (
                <div
                  key={area}
                  className="group flex items-center gap-2.5 rounded-2xl px-4 py-3.5 border border-white/[0.08] bg-white/[0.03] transition-all duration-200 hover:-translate-y-px hover:bg-white/[0.05] hover:border-white/[0.14]"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                    style={{ backgroundColor: "var(--brand)" }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-white/80">{area}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/35 mt-5 pl-1">
              + surrounding communities in Bucks, Montgomery &amp; Philadelphia counties
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
