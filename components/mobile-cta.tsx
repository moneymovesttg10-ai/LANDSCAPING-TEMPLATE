"use client";

import { Phone, FileText } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

export default function MobileCTA() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    /* Visible only on mobile/tablet — hidden on lg+ so it doesn't compete with desktop nav */
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* Frosted glass backdrop */}
      <div
        className="border-t border-white/10 backdrop-blur-xl"
        style={{ backgroundColor: "rgba(11,15,20,0.92)" }}
      >
        <div className="flex items-stretch gap-0">
          {/* Call Now */}
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-3.5 text-white transition-all active:bg-white/5"
            style={{ borderRight: "1px solid rgba(255,255,255,0.07)" }}
            aria-label={`Call us at ${BUSINESS_CONFIG.phone}`}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "var(--brand)" }}
              aria-hidden="true"
            >
              <Phone className="w-4 h-4 text-white" />
            </div>
            <span className="text-[11px] font-semibold tracking-wide text-white/80">Call Now</span>
          </a>

          {/* Free Estimate — primary action */}
          <button
            onClick={scrollToContact}
            className="flex-[1.4] flex flex-col items-center justify-center gap-1 py-3.5 text-white transition-all active:opacity-90"
            style={{ backgroundColor: "var(--brand)" }}
            aria-label="Get a free estimate"
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/20"
              aria-hidden="true"
            >
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="text-[11px] font-bold tracking-wide">Free Estimate</span>
          </button>
        </div>
      </div>
    </div>
  );
}
