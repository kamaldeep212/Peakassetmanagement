"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => setActive((p) => (p + 1) % testimonials.length), []);
  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next]);

  const t = testimonials[active];

  return (
    <section className="py-24" style={{ background: "#0d0f0e", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-16 items-start">

          {/* Left: label + controls */}
          <div className="lg:sticky lg:top-24">
            <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-6">
              Built on trust
            </span>

            {/* Dot nav */}
            <div className="flex flex-row lg:flex-col gap-3 mb-6 lg:mb-8">
              {testimonials.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="flex items-center gap-3 group text-left"
                  aria-label={`Testimonial from ${q.name}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${i === active ? "bg-peak-teal" : "bg-white/15 group-hover:bg-white/30"}`} />
                  <span className={`hidden lg:block text-xs transition-colors ${i === active ? "text-peak-grey/70" : "text-peak-grey/25 group-hover:text-peak-grey/40"}`}>
                    {q.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Prev / Next */}
            <div className="hidden lg:flex gap-2">
              <button onClick={prev} className="p-2.5 rounded-lg border transition-colors hover:border-peak-teal/40 hover:text-peak-teal" style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(215,218,217,0.35)" }} aria-label="Previous">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={next} className="p-2.5 rounded-lg border transition-colors hover:border-peak-teal/40 hover:text-peak-teal" style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(215,218,217,0.35)" }} aria-label="Next">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>

          {/* Right: quote */}
          <div className="relative min-h-56">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <svg className="w-8 h-8 text-peak-teal/20 mb-7" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4V8zm14 0c-4.4 0-8 3.6-8 16v8h8v-8h-4c0-2.2 1.8-4 4-4V8z"/>
                </svg>

                <blockquote className="text-xl sm:text-2xl text-peak-white font-medium leading-snug tracking-tight mb-8 max-w-[56ch]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(0,144,156,0.1)", border: "1px solid rgba(0,144,156,0.2)" }}>
                    <span className="text-[10px] font-bold text-peak-teal">
                      {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-peak-white">{t.name}</p>
                    <p className="text-xs text-peak-teal mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
