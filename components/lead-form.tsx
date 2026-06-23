"use client";

import { useState } from "react";
import { Phone, CheckCircle2, ShieldCheck, Clock, Star, Loader2, AlertCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function LeadForm() {
  if (!BUSINESS_CONFIG.features.showQuoteForm) return null;

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    details: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(BUSINESS_CONFIG.formspreeUrl || "#", {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: form.service,
          message: form.details,
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(
          (data as { error?: string }).error ||
            "Something went wrong. Please try again or call us directly."
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg("Unable to send your request. Please check your connection or call us directly.");
      setStatus("error");
    }
  };

  const field = BUSINESS_CONFIG.form.fields;

  const inputCls =
    "w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:border-white/20 transition-all duration-200 [color-scheme:dark]";
  const selectCls =
    "w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-sm text-white focus:outline-none focus:ring-2 focus:border-white/20 transition-all duration-200 appearance-none cursor-pointer [color-scheme:light]";
  const inputStyle = { "--tw-ring-color": "var(--brand)", "--tw-ring-offset-width": "0px" } as React.CSSProperties;
  const optionCls = "bg-white text-slate-900";

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ backgroundColor: "var(--surface-dark)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header */}
        <div className="max-w-xl mb-14">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
            style={{ color: "var(--brand)" }}
          >
            Free Estimate
          </span>
          <h2
            className="font-serif font-bold text-white text-balance leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
          >
            {BUSINESS_CONFIG.form.heading}
          </h2>
          <p className="text-white/50 leading-relaxed">
            {BUSINESS_CONFIG.form.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">

          {/* Left: form */}
          <div>
            {status === "success" ? (
              <div
                className="rounded-3xl p-10 text-center border border-white/10"
                style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: "rgba(16,185,129,0.15)" }}
                >
                  <CheckCircle2
                    className="w-8 h-8"
                    style={{ color: "var(--brand)" }}
                  />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  Request Received!
                </h3>
                <p className="text-white/50 mb-2">
                  Thanks for reaching out. We&apos;ll contact you shortly — typically within 24 hours.
                </p>
                <p className="text-white/50 mb-7">
                  For immediate assistance, please call us directly.
                </p>
                <a
                  href={`tel:${BUSINESS_CONFIG.phone}`}
                  className="inline-flex items-center gap-2 font-semibold text-white px-7 py-3.5 rounded-2xl transition-all hover:opacity-90"
                  style={{ backgroundColor: "var(--brand)" }}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {BUSINESS_CONFIG.phone}
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                action={BUSINESS_CONFIG.formspreeUrl || "#"}
                method="POST"
                className="rounded-3xl p-7 sm:p-9 space-y-5 border border-white/10"
                style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                noValidate
              >
                {/* Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                      {field.name} <span className="text-red-400" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                      className={inputCls}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                      {field.phone} <span className="text-red-400" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(215) 555-0000"
                      className={inputCls}
                      style={inputStyle}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                    {field.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@email.com"
                    className={inputCls}
                    style={inputStyle}
                  />
                </div>

                {/* Service select */}
                <div>
                  <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                    {field.service} <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={selectCls}
                    style={inputStyle}
                  >
                    <option value="" className={optionCls}>Select a service…</option>
                    {BUSINESS_CONFIG.form.serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className={optionCls}>{opt}</option>
                    ))}
                  </select>
                </div>

                {/* Details */}
                <div>
                  <label htmlFor="details" className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                    {field.details}
                  </label>
                  <textarea
                    id="details"
                    name="message"
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Tell us about your project, property size, timeline, etc."
                    className={inputCls + " resize-none"}
                    style={inputStyle}
                  />
                </div>

                {/* Error banner */}
                {status === "error" && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full font-semibold text-white py-4 rounded-2xl transition-all duration-200 hover:-translate-y-px active:translate-y-0 text-sm flex items-center justify-center gap-2.5 disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "var(--brand)", boxShadow: "var(--shadow-brand)" }}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    BUSINESS_CONFIG.form.submitLabel
                  )}
                </button>

                <p className="text-xs text-center text-white/25">
                  No spam, ever. Your information is private and secure.
                </p>
              </form>
            )}
          </div>

          {/* Right: sidebar */}
          <div className="lg:sticky lg:top-28 space-y-5">
            {/* Phone CTA card */}
            <div
              className="rounded-3xl p-6 border border-white/10"
              style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            >
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-4">
                Prefer to call?
              </p>
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="group flex items-center gap-4 text-white"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  style={{ backgroundColor: "var(--brand)" }}
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold text-xl tracking-tight leading-tight group-hover:text-white/80 transition-colors">
                    {BUSINESS_CONFIG.phone}
                  </p>
                  <p className="text-white/40 text-xs mt-0.5">{BUSINESS_CONFIG.hours.weekdays}</p>
                </div>
              </a>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-white/35 text-xs">{BUSINESS_CONFIG.hours.saturday} &nbsp;·&nbsp; {BUSINESS_CONFIG.hours.sunday}</p>
              </div>
            </div>

            {/* Trust checklist */}
            <div
              className="rounded-3xl p-6 border border-white/10"
              style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            >
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-5">
                Why homeowners choose us
              </p>
              <ul className="space-y-4">
                {[
                  { icon: ShieldCheck, label: "Licensed & Insured" },
                  { icon: Clock, label: "Response within 24 hours" },
                  { icon: Star, label: "300+ five-star reviews" },
                  { icon: CheckCircle2, label: "100% satisfaction guarantee" },
                ].map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "rgba(16,185,129,0.12)" }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: "var(--brand)" }} aria-hidden="true" />
                    </div>
                    <span className="text-sm text-white/60">{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* License line */}
            <p className="text-xs text-white/25 text-center px-2">
              {BUSINESS_CONFIG.license} &nbsp;·&nbsp; {BUSINESS_CONFIG.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
