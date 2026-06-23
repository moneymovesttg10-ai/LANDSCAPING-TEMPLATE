import { BUSINESS_CONFIG } from "@/lib/config";

export default function TrustBar() {
  return (
    <section
      id="trust"
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
      aria-label="Trust metrics"
    >
      {/* Subtle top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent 0%, var(--brand) 50%, transparent 100%)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {BUSINESS_CONFIG.trustMetrics.map((metric, i) => (
            <div
              key={i}
              className={`group flex flex-col items-center justify-center gap-1.5 py-8 px-6 text-center transition-all duration-200 hover:bg-white/[0.03] relative ${
                i < BUSINESS_CONFIG.trustMetrics.length - 1 ? "border-r border-white/[0.07]" : ""
              }`}
            >
              {/* Value */}
              <span
                className="font-serif font-bold leading-none"
                style={{
                  color: "var(--brand)",
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                }}
              >
                {metric.value}
              </span>
              {/* Label */}
              <span className="text-xs font-medium text-white/45 uppercase tracking-widest mt-0.5">
                {metric.label}
              </span>
              {/* Hover glow */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: "var(--brand)" }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.06]" aria-hidden="true" />
    </section>
  );
}
