import { Quote } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function GoogleReviewBadge() {
  const googleUrl = BUSINESS_CONFIG.socialLinks.google;
  const badge = (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/40 px-2 py-0.5">
      <GoogleLogo className="h-3.5 w-3.5 shrink-0" />
      <span className="text-[10px] font-medium leading-none text-muted-foreground">
        Google Review
      </span>
    </span>
  );

  if (!googleUrl) return badge;

  return (
    <a
      href={googleUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View on Google Reviews"
      className="transition-opacity hover:opacity-80"
    >
      {badge}
    </a>
  );
}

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

      <div className="flex items-center justify-between gap-3 pr-10">
        <Stars rating={rating} />
        <GoogleReviewBadge />
      </div>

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
