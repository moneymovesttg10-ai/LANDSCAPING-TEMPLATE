"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, MessageCircle, Send, ChevronDown } from "lucide-react";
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

const buildWelcomeMessages = (): Message[] => {
  const navHint = BUSINESS_CONFIG.navLinks
    .slice(0, 4)
    .map((l) => l.label)
    .join(", ");

  return [
    {
      id: nextId(),
      from: "bot",
      text: `Welcome to ${BUSINESS_CONFIG.businessName}! 👋 Glad you're here.`,
    },
    {
      id: nextId(),
      from: "bot",
      text: `Use the menu above to explore ${navHint}, or scroll down for our free estimate form. Tap a quick question below, or type anything — I'm happy to help!`,
    },
  ];
};

export default function FaqWidget() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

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

  const handleToggle = () => {
    if (!open && !hasOpened) {
      setHasOpened(true);
      setMessages(buildWelcomeMessages());
    }
    setOpen((v) => !v);
  };

  if (!mounted) return null;

  const widget = (
    <>
      {/* FAB — fixed to viewport, above mobile sticky bar */}
      <button
        onClick={handleToggle}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed z-[100] flex items-center justify-center w-16 h-16 rounded-full text-white shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0 touch-manipulation bottom-[calc(4.5rem+0.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-6 right-[max(0.75rem,env(safe-area-inset-right,0px))]"
        style={{ backgroundColor: "var(--brand)" }}
      >
        {open
          ? <X className="w-7 h-7" aria-hidden="true" />
          : <MessageCircle className="w-7 h-7" aria-hidden="true" />
        }
        {!open && !hasOpened && (
          <span
            className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[1.375rem] h-[1.375rem] px-1 rounded-full bg-red-500 text-white text-[11px] font-bold leading-none shadow-sm ring-2 ring-white"
            aria-hidden="true"
          >
            1
          </span>
        )}
      </button>

      {/* Chat panel */}
      <div
        role="dialog"
        aria-label="Quick answers"
        aria-modal="false"
        className={[
          "fixed z-[100] bottom-[calc(4.5rem+0.75rem+4rem+0.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-[calc(1.5rem+4rem+0.75rem)]",
          "right-[max(0.75rem,env(safe-area-inset-right,0px))]",
          "w-[360px] max-w-[calc(100vw-1.5rem-env(safe-area-inset-right,0px)-env(safe-area-inset-left,0px))] rounded-3xl overflow-hidden",
          "flex flex-col bg-white shadow-card-hover",
          "transition-all duration-300 origin-bottom-right",
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-3 pointer-events-none",
        ].join(" ")}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 text-white text-sm font-bold"
              style={{ backgroundColor: "var(--brand)" }}
              aria-hidden="true"
            >
              {BUSINESS_CONFIG.businessName.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm leading-tight">{BUSINESS_CONFIG.businessName}</p>
              <p className="text-muted-foreground text-xs flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />
                Instant Help
              </p>
            </div>
          </div>
          <button
            onClick={handleToggle}
            aria-label="Close"
            className="w-7 h-7 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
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
                    : "text-foreground/80 rounded-bl-sm bg-muted",
                ].join(" ")}
                style={
                  msg.from === "user"
                    ? { backgroundColor: "var(--brand)" }
                    : {}
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5 bg-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 animate-bounce [animation-delay:0ms]" aria-hidden="true" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 animate-bounce [animation-delay:150ms]" aria-hidden="true" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 animate-bounce [animation-delay:300ms]" aria-hidden="true" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick question pills */}
        <div className="px-4 pb-3 pt-3 flex flex-wrap gap-1.5 border-t border-border">
          {BUSINESS_CONFIG.quickQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleQuestion(q)}
              className="text-[11px] font-medium px-3 py-1.5 rounded-full text-muted-foreground bg-muted hover:text-foreground transition-all duration-200"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--brand)";
              }}
              onMouseLeave={(e) => {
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
            className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5 bg-muted border border-border focus-within:ring-1 transition-shadow"
            style={{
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
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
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

  return createPortal(widget, document.body);
}
