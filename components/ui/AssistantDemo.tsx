"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import {
  assistantFallback,
  assistantIntro,
  assistantSuggestions,
  findAnswer,
} from "@/data/assistant";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
  links?: { label: string; href: string }[];
};

let nextId = 1;

export function AssistantDemo() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", text: assistantIntro },
  ]);
  const reducedMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(focusTimer);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "end" });
  }, [messages, typing, open, reducedMotion]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function respond(question: string) {
    const cleaned = question.trim();
    if (!cleaned || typing) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId++, role: "user", text: cleaned },
    ]);
    setInput("");
    setTyping(true);

    const answer = findAnswer(cleaned);
    const reply: Message = {
      id: nextId++,
      role: "assistant",
      text: answer ? answer.answer : assistantFallback,
      links: answer?.links,
    };

    const delay = reducedMotion ? 0 : 380;
    timerRef.current = setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, reply]);
    }, delay);
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            id="assistant-demo-panel"
            role="dialog"
            aria-label="Assistant de démonstration ACIGI"
            initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-50 flex h-[calc(100vh-8rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-lg border border-navy-line bg-paper shadow-lift sm:bottom-24 sm:right-6 sm:h-[520px] sm:w-96"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3 text-paper">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-yellow text-navy">
                  <Sparkles aria-hidden className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold">
                    Assistant ACIGI
                  </p>
                  <p className="truncate font-mono text-xs text-cream/70">
                    Version démonstration
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer l'assistant"
                className="flex size-8 shrink-0 items-center justify-center rounded-sm text-cream/80 hover:bg-paper/10 hover:text-paper"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>

            {/* Bandeau de transparence */}
            <div className="border-b border-line bg-cream px-4 py-2 text-xs text-muted">
              Réponses préparées à partir des contenus validés du site — sans IA en direct.
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-cream/60 px-4 py-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-md px-3 py-2 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-action text-paper"
                        : "border border-line bg-paper text-ink"
                    }`}
                  >
                    <p className="pretty">{message.text}</p>
                    {message.links && message.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {message.links.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center rounded-sm bg-cream px-2 py-1 font-display text-xs font-semibold text-action hover:bg-yellow/30"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div
                    aria-label="Réponse en cours"
                    className="flex items-center gap-1 rounded-md border border-line bg-paper px-3 py-3"
                  >
                    <span className="size-1.5 animate-pulse rounded-full bg-gray" />
                    <span className="size-1.5 animate-pulse rounded-full bg-gray [animation-delay:120ms]" />
                    <span className="size-1.5 animate-pulse rounded-full bg-gray [animation-delay:240ms]" />
                  </div>
                </div>
              )}

              {messages.length <= 1 && !typing && (
                <div className="pt-1">
                  <p className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    Questions suggérées
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {assistantSuggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => respond(suggestion)}
                        className="rounded-sm border border-navy/20 bg-paper px-2.5 py-1.5 text-left text-xs text-navy hover:border-action hover:text-action"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Saisie */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                respond(input);
              }}
              className="flex items-center gap-2 border-t border-line bg-paper p-3"
            >
              <label htmlFor="assistant-demo-input" className="sr-only">
                Poser une question à l'assistant de démonstration
              </label>
              <input
                ref={inputRef}
                id="assistant-demo-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Posez votre question…"
                autoComplete="off"
                className="h-10 min-w-0 flex-1 rounded-sm border border-line bg-cream/50 px-3 text-sm text-ink placeholder:text-gray focus:border-action focus:bg-paper focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Envoyer la question"
                className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-action text-paper hover:bg-action-hover disabled:opacity-40"
              >
                <Send aria-hidden className="size-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bouton flottant */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="assistant-demo-panel"
        aria-label={open ? "Fermer l'assistant ACIGI" : "Ouvrir l'assistant de démonstration ACIGI"}
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2.5 rounded-full bg-navy py-3 pl-4 pr-3 font-display text-sm font-semibold text-paper shadow-lift hover:bg-navy-soft sm:bottom-6 sm:right-6"
      >
        {open ? (
          <X aria-hidden className="size-5 text-yellow" />
        ) : (
          <MessageCircle aria-hidden className="size-5 text-yellow" />
        )}
        <span>{open ? "Fermer" : "Assistant ACIGI"}</span>
        {!open && (
          <span className="rounded-full bg-yellow px-2 py-0.5 font-mono text-xs font-medium text-navy">
            Démo
          </span>
        )}
      </button>
    </>
  );
}
