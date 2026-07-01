import { Quote } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="w-3.5 h-3.5"
          viewBox="0 0 20 20"
          fill={i < rating ? "#f59e0b" : "rgba(245,158,11,0.25)"}
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  name,
  location,
  text,
  rating,
}: {
  name: string;
  location: string;
  text: string;
  rating: number;
}) {
  return (
    <article className="group relative flex w-[min(100vw-2.5rem,22rem)] shrink-0 flex-col gap-5 rounded-3xl bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover">
      <Quote
        className="absolute top-6 right-6 h-8 w-8 opacity-10"
        style={{ color: "var(--brand)" }}
        aria-hidden="true"
      />

      <Stars rating={rating} />

      <blockquote className="flex-1 text-sm leading-[1.7] text-foreground/70">
        &ldquo;{text}&rdquo;
      </blockquote>

      <footer className="flex items-center gap-3 border-t border-border pt-5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          style={{
            backgroundColor: "var(--brand-light)",
            color: "var(--brand-dark)",
          }}
          aria-hidden="true"
        >
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight text-foreground">
            {name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{location}</p>
        </div>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  if (!BUSINESS_CONFIG.features.showTestimonials) return null;

  const testimonials = BUSINESS_CONFIG.testimonials;
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span
              className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--brand)" }}
            >
              What Clients Say
            </span>
            <h2
              className="text-balance font-serif font-bold leading-tight text-foreground"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.02em",
              }}
            >
              300+ Five-Star Reviews
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Don&apos;t take our word for it — here&apos;s what homeowners across
            Greater Philadelphia say.
          </p>
        </div>

        <div className="testimonials-scroll-mask -mx-5 sm:-mx-8 lg:-mx-10">
          <div className="testimonials-scroll flex w-max gap-5 px-5 sm:px-8 lg:px-10">
            {duplicatedTestimonials.map((t, i) => (
              <TestimonialCard
                key={`${t.name}-${i}`}
                name={t.name}
                location={t.location}
                text={t.text}
                rating={t.rating}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
