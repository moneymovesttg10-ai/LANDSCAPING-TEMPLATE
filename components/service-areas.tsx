import { MapPin, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function ServiceAreas() {
  if (!BUSINESS_CONFIG.features.showServiceAreas) return null;

  return (
    <section
      id="areas"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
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
              className="font-serif font-bold text-foreground text-balance leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Proudly Serving Greater Philadelphia
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-[15px]">
              We&apos;re a local company — our crews live and work in the same communities we serve.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-[15px]">
              Not sure if we cover your area? Call us — if we can&apos;t help, we&apos;ll point you to someone who can.
            </p>

            {/* Location badge */}
            <div
              className="inline-flex items-center gap-2.5 text-sm font-semibold px-4 py-2.5 rounded-xl"
              style={{
                backgroundColor: "var(--brand-light)",
                color: "var(--brand-dark)",
              }}
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Based in Philadelphia, PA
            </div>

            {/* Call CTA */}
            <div className="mt-6">
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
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
                  className="group flex items-center gap-2.5 rounded-2xl px-4 py-3.5 bg-white shadow-card transition-all duration-200 hover:-translate-y-px hover:shadow-card-hover"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                    style={{ backgroundColor: "var(--brand)" }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-foreground/80">{area}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-5 pl-1">
              + surrounding communities in Bucks, Montgomery &amp; Philadelphia counties
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
