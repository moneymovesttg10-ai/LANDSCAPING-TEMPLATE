"use client";

import { useState } from "react";
import Image from "next/image";
import { BUSINESS_CONFIG } from "@/lib/config";

const ASPECT_CLASSES = [
  "aspect-[3/4]",   // tall
  "aspect-[4/3]",   // wide
  "aspect-[1/1]",   // square
  "aspect-[4/3]",   // wide
  "aspect-[3/4]",   // tall
  "aspect-[4/3]",   // wide
];

export default function Gallery() {
  if (!BUSINESS_CONFIG.features.showGallery) return null;

  const categories = ["All", ...Array.from(new Set(BUSINESS_CONFIG.gallery.map((g) => g.category)))];
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? BUSINESS_CONFIG.gallery
      : BUSINESS_CONFIG.gallery.filter((g) => g.category === active);

  return (
    <section
      id="gallery"
      className="section-pad"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
              style={{ color: "var(--brand)" }}
            >
              Our Work
            </span>
            <h2
              className="font-serif font-bold text-white text-balance leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Project Showcase
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200 ${
                  active === cat
                    ? "text-white border-transparent"
                    : "text-white/50 border-white/15 hover:text-white hover:border-white/30"
                }`}
                style={
                  active === cat
                    ? { backgroundColor: "var(--brand)", borderColor: "var(--brand)" }
                    : {}
                }
                aria-pressed={active === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid using CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <div
              key={`${active}-${i}`}
              className={`group relative overflow-hidden rounded-2xl bg-white/5 break-inside-avoid ${
                ASPECT_CLASSES[i % ASPECT_CLASSES.length]
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Permanent subtle gradient for readability */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(11,15,20,0.7) 0%, transparent 50%)" }}
                aria-hidden="true"
              />

              {/* Info — always visible at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span
                  className="text-[10px] font-bold uppercase tracking-widest mb-0.5 block"
                  style={{ color: "var(--brand)" }}
                >
                  {item.category}
                </span>
                <p className="text-white text-sm font-semibold leading-snug">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
