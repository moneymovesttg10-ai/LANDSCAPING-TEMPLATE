"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

function Slider({ before, after, label, location }: {
  before: string;
  after: string;
  label: string;
  location: string;
}) {
  const [pct, setPct] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const clamp = (v: number) => Math.max(2, Math.min(98, v));

  const getPct = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return 50;
    return clamp(((clientX - rect.left) / rect.width) * 100);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    dragging.current = true;
  };
  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!dragging.current) return;
    setPct(getPct(e.clientX));
  }, [getPct]);
  const onMouseUp = useCallback(() => { dragging.current = false; }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    dragging.current = true;
    setPct(getPct(e.touches[0].clientX));
  };
  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!dragging.current) return;
    setPct(getPct(e.touches[0].clientX));
  }, [getPct]);
  const onTouchEnd = useCallback(() => { dragging.current = false; }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  return (
    <div className="flex flex-col gap-3">
      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl aspect-[4/3] cursor-col-resize select-none border border-white/[0.1] bg-white/[0.03]"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        aria-label={`Before and after comparison: ${label}`}
        role="img"
      >
        {/* After image — full width underneath */}
        <Image
          src={after}
          alt={`After: ${label}`}
          fill
          className="object-cover pointer-events-none"
          sizes="(max-width: 768px) 100vw, 50vw"
          draggable={false}
        />

        {/* Before image — clipped on left side */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          aria-hidden="true"
        >
          <Image
            src={before}
            alt={`Before: ${label}`}
            fill
            className="object-cover pointer-events-none"
            sizes="(max-width: 768px) 100vw, 50vw"
            draggable={false}
          />
        </div>

        {/* Subtle edge vignette for depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 40px rgba(0,0,0,0.25)",
          }}
          aria-hidden="true"
        />

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5"
          style={{
            left: `${pct}%`,
            backgroundColor: "var(--brand)",
            boxShadow: "0 0 16px rgba(16,185,129,0.6)",
          }}
          aria-hidden="true"
        />

        {/* Drag handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 border-2"
          style={{
            left: `${pct}%`,
            backgroundColor: "var(--surface-dark)",
            borderColor: "var(--brand)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.5), 0 0 12px rgba(16,185,129,0.3)",
          }}
          aria-hidden="true"
        >
          <ChevronLeft className="w-3.5 h-3.5" style={{ color: "var(--brand)" }} />
          <ChevronRight className="w-3.5 h-3.5" style={{ color: "var(--brand)" }} />
        </div>

        {/* Before / After labels */}
        <div
          className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm"
          aria-hidden="true"
          style={{
            opacity: pct < 85 ? 1 : 0,
            transition: "opacity 0.2s",
            backgroundColor: "rgba(11,15,20,0.75)",
            color: "var(--brand)",
            border: "1px solid rgba(16,185,129,0.3)",
          }}
        >
          Before
        </div>
        <div
          className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm"
          aria-hidden="true"
          style={{
            opacity: pct > 15 ? 1 : 0,
            transition: "opacity 0.2s",
            backgroundColor: "rgba(11,15,20,0.75)",
            color: "var(--brand)",
            border: "1px solid rgba(16,185,129,0.3)",
          }}
        >
          After
        </div>
      </div>

      {/* Caption */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="text-xs text-white/40">{location}</p>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  if (!BUSINESS_CONFIG.features.showBeforeAfter) return null;

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-dark-2)" }}
    >
      {/* Brand glow from bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(16,185,129,0.1) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
            style={{ color: "var(--brand)" }}
          >
            Transformations
          </span>
          <h2
            className="font-serif font-bold text-white text-balance leading-tight mb-4"
            style={{ fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)", letterSpacing: "-0.02em" }}
          >
            See the Difference We Make
          </h2>
          <p className="text-white/45 text-sm leading-relaxed mb-6">
            Drag the slider to reveal the full transformation. Every project tells a story.
          </p>

          {/* Drag hint pill */}
          <div
            className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-full"
            style={{
              backgroundColor: "rgba(16,185,129,0.1)",
              color: "var(--brand)",
              border: "1px solid rgba(16,185,129,0.2)",
            }}
          >
            <MoveHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            Drag to compare before &amp; after
          </div>
        </div>

        {/* Sliders grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_CONFIG.beforeAfter.map((item, i) => (
            <Slider
              key={i}
              before={item.before}
              after={item.after}
              label={item.label}
              location={item.location}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
