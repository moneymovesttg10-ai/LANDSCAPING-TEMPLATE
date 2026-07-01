import { BUSINESS_CONFIG } from "@/lib/config";

export default function TrustBar() {
  return (
    <section
      id="trust"
      className="relative overflow-hidden border-b border-border"
      style={{ backgroundColor: "var(--surface-dark-2)" }}
      aria-label="Trust metrics"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {BUSINESS_CONFIG.trustMetrics.map((metric, i) => (
            <div
              key={i}
              className={`group flex flex-col items-center justify-center gap-1.5 py-8 px-6 text-center transition-all duration-200 relative ${
                i < BUSINESS_CONFIG.trustMetrics.length - 1 ? "border-r border-border" : ""
              }`}
            >
              <span
                className="font-serif font-bold leading-none"
                style={{
                  color: "var(--brand)",
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                }}
              >
                {metric.value.includes("★") ? (
                  <>
                    {metric.value.replace(" ★", "")}
                    <span className="text-amber-400"> ★</span>
                  </>
                ) : (
                  metric.value
                )}
              </span>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest mt-0.5">
                {metric.label}
              </span>
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: "var(--brand)" }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
