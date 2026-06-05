"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 70, damping: 18 },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-[70dvh] sm:min-h-dvh flex items-center overflow-hidden">
      {/* Fallback background */}
      <div className="absolute inset-0 bg-peak-bg" />

      {/* Hero background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover object-center sm:object-center"
        style={{ objectPosition: "60% center" }}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/hero-bg.webm" type="video/webm" />
        <source src="/hero-bg.mp4"  type="video/mp4" />
      </video>

      {/* Dark overlay — heavier on mobile to mask compression artefacts */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to right, rgba(12,14,13,0.82) 0%, rgba(12,14,13,0.68) 55%, rgba(12,14,13,0.45) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="py-28 lg:py-0 min-h-dvh flex flex-col justify-center items-center text-center w-full"
        >
          <motion.span
            variants={item}
            className="inline-block text-[11px] font-semibold text-peak-teal tracking-[0.22em] uppercase mb-7"
          >
            Boutique Investment Management · Melbourne
          </motion.span>

          <motion.h1
            variants={item}
            className="font-bold text-peak-white tracking-tighter leading-[0.9] mb-6"
            style={{ fontSize: "clamp(3rem, 7.5vw, 5.5rem)" }}
          >
            We co-invest<br />
            <span className="text-peak-teal">alongside you.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-[1.0625rem] text-peak-grey/65 leading-relaxed max-w-[50ch] mb-10 mx-auto"
          >
            Boutique investment management and corporate advisory. We only
            recommend the deals we invest in ourselves.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3.5">
            <motion.div whileHover={{ scale: 1.025 }} whileTap={{ scale: 0.975 }}>
              <Link
                href="/invest"
                className="inline-block px-7 py-3.5 bg-peak-teal text-white font-semibold rounded-lg text-sm hover:bg-peak-teal-bright transition-colors"
              >
                Invest With Us
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.025 }} whileTap={{ scale: 0.975 }}>
              <Link
                href="/invest"
                className="inline-block px-7 py-3.5 border border-white/12 text-peak-grey font-semibold rounded-lg text-sm hover:border-peak-teal/50 hover:text-peak-teal transition-colors"
              >
                Download Brochure
              </Link>
            </motion.div>
          </motion.div>

          {/* Inline stat strip */}
          <motion.div
            variants={item}
            className="flex flex-wrap justify-center gap-10 mt-14 pt-10 border-t border-white/6 w-full max-w-xl mx-auto"
          >
            {[
              { v: "$1B+", l: "Capital raised" },
              { v: "300+", l: "Transactions" },
              { v: "36K+", l: "Investor community" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold text-peak-white tracking-tight">{s.v}</div>
                <div className="text-[11px] text-peak-grey/40 uppercase tracking-wider mt-0.5">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
