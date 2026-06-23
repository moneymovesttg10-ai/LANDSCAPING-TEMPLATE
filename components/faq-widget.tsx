"use client";

import { useState, useRef, useEffect } from "react";
import { X, HelpCircle, Send, ChevronDown } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";

type Message = {
  id: number;
  from: "user" | "bot";
  text: string;
};

const FALLBACK =
  `Thanks for reaching out! For the best answer, please submit the estimate form above or call us directly at ${BUSINESS_CONFIG.phone}. We'd love to help.`;

let msgId = 0;
const nextId = () => ++msgId;

export default function FaqWidget() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: nextId(),
      from: "bot",
      text: `Hi! Welcome to ${BUSINESS_CONFIG.businessName}. How can we help you today?`,
    },
  ]);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Focus input when widget opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const addMessage = (from: "user" | "bot", text: string) => {
    setMessages((prev) => [...prev, { id: nextId(), from, text }]);
  };

  const handleQuestion = (question: string) => {
    addMessage("user", question);
    setTyping(true);

    // Find matching answer (case-insensitive exact or partial match)
    const answer =
      BUSINESS_CONFIG.faqResponses[question] ??
      Object.entries(BUSINESS_CONFIG.faqResponses).find(([key]) =>
        question.toLowerCase().includes(key.toLowerCase())
      )?.[1] ??
      FALLBACK;

    setTimeout(() => {
      setTyping(false);
      addMessage("bot", answer);
    }, 600);
  };

  const handleSend = () => {
    const q = inputValue.trim();
    if (!q) return;
    setInputValue("");
    handleQuestion(q);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <>
      {/* FAB — positioned above mobile sticky bar on small screens */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close quick answers" : "Get instant answers"}
        className="fixed bottom-24 lg:bottom-8 right-5 sm:right-6 z-50 flex items-center gap-2.5 text-white shadow-2xl transition-all duration-300 hover:shadow-brand hover:-translate-y-0.5 active:translate-y-0"
        style={{
          backgroundColor: "var(--surface-dark)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: open ? "1rem" : "2rem",
          padding: open ? "0.5rem 1rem 0.5rem 0.75rem" : "0.75rem 1.25rem 0.75rem 0.875rem",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="relative w-7 h-7 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: "var(--brand)" }}
          aria-hidden="true"
        >
          {!open && (
            <span
              className="absolute inset-0 rounded-full animate-ping opacity-40"
              style={{ backgroundColor: "var(--brand)" }}
            />
          )}
          {open
            ? <X className="w-3.5 h-3.5 relative z-10" />
            : <HelpCircle className="w-3.5 h-3.5 relative z-10" />
          }
        </div>
        <span className="text-sm font-semibold text-white/90">
          {open ? "Close" : "Quick Answers"}
        </span>
      </button>

      {/* Chat panel */}
      <div
        role="dialog"
        aria-label="Quick answers"
        aria-modal="false"
        className={[
          "fixed bottom-[calc(6rem+4.5rem)] lg:bottom-24 right-5 sm:right-6 z-50",
          "w-[360px] max-w-[calc(100vw-2.5rem)] rounded-3xl overflow-hidden",
          "flex flex-col",
          "transition-all duration-300 origin-bottom-right",
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-3 pointer-events-none",
        ].join(" ")}
        style={{
          backgroundColor: "var(--surface-dark)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 text-white text-sm font-bold"
              style={{ backgroundColor: "var(--brand)" }}
              aria-hidden="true"
            >
              {BUSINESS_CONFIG.businessName.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-white text-sm leading-tight">{BUSINESS_CONFIG.businessName}</p>
              <p className="text-white/40 text-xs flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />
                Instant Help
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="w-7 h-7 rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 max-h-64">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={[
                  "max-w-[88%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed",
                  msg.from === "user"
                    ? "text-white rounded-br-sm"
                    : "text-white/80 rounded-bl-sm",
                ].join(" ")}
                style={
                  msg.from === "user"
                    ? { backgroundColor: "var(--brand)" }
                    : { backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.06)" }
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div
                className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5"
                style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce [animation-delay:0ms]" aria-hidden="true" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce [animation-delay:150ms]" aria-hidden="true" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce [animation-delay:300ms]" aria-hidden="true" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick question pills */}
        <div
          className="px-4 pb-3 pt-3 flex flex-wrap gap-1.5 border-t"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          {BUSINESS_CONFIG.quickQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleQuestion(q)}
              className="text-[11px] font-medium px-3 py-1.5 rounded-full text-white/60 hover:text-white transition-all duration-200"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--brand)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--brand)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "";
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 pb-4">
          <div
            className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5 focus-within:ring-1 transition-shadow"
            style={{
              backgroundColor: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              "--tw-ring-color": "var(--brand)",
            } as React.CSSProperties}
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question…"
              aria-label="Type your question"
              className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              aria-label="Send"
              className="w-7 h-7 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-30 hover:opacity-90"
              style={{ backgroundColor: "var(--brand)" }}
            >
              <Send className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
