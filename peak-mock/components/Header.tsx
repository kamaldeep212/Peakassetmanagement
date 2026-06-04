"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const services = [
  { label: "Equity Capital Markets", href: "/services/equity-capital-markets", desc: "Placements, IPOs & raises" },
  { label: "Corporate Advisory",     href: "/services/corporate-advisory",      desc: "Strategy & M&A" },
  { label: "Research",               href: "/research",                          desc: "Institutional analysis" },
];

const navLinks = [
  { href: "/transactions", label: "Transactions" },
  { href: "/news",         label: "News & Media" },
  { href: "/about",        label: "About" },
];

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Header() {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{
        background: "rgba(12,14,13,0.88)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-15">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 group">
          <span className="text-peak-white font-bold text-lg tracking-tight">
            Peak
            <span className="text-peak-teal group-hover:text-peak-teal-bright transition-colors">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                pathname.startsWith("/services") || pathname === "/research"
                  ? "text-peak-teal"
                  : "text-peak-grey/70 hover:text-peak-white"
              }`}
            >
              Services
              <motion.svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                animate={{ rotate: servicesOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </motion.svg>
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full left-0 mt-3 w-64 py-2 rounded-xl overflow-hidden"
                  style={{
                    background: "rgba(13,15,14,0.97)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
                  }}
                >
                  {services.map((s, i) => (
                    <motion.div
                      key={s.href}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.18 }}
                    >
                      <Link
                        href={s.href}
                        className="flex flex-col px-4 py-3 hover:bg-white/4 transition-colors group/item"
                        onClick={() => setServicesOpen(false)}
                      >
                        <span className="text-sm font-medium text-peak-white group-hover/item:text-peak-teal transition-colors">
                          {s.label}
                        </span>
                        <span className="text-xs text-peak-grey/40 mt-0.5">{s.desc}</span>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                isActive(l.href) ? "text-peak-teal" : "text-peak-grey/70 hover:text-peak-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/invest"
            className="px-4 py-2 text-sm font-semibold bg-peak-teal text-white rounded-lg hover:bg-peak-teal-bright transition-colors"
          >
            Invest With Us
          </Link>
          <Link
            href="/invest"
            className="px-4 py-2 text-sm font-medium text-peak-grey/60 hover:text-peak-teal transition-colors"
          >
            Brochure
          </Link>
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            href="/invest"
            className="px-3.5 py-1.5 text-xs font-semibold bg-peak-teal text-white rounded-lg"
          >
            Invest
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-peak-grey/60 hover:text-peak-white transition-colors p-1"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.svg key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </motion.svg>
              ) : (
                <motion.svg key="bars" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }} className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </motion.svg>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "rgba(11,13,12,0.98)" }}
          >
            <div className="px-4 py-5 space-y-1">
              <p className="text-[10px] font-semibold text-peak-grey/30 uppercase tracking-[0.2em] px-2 pb-2 pt-1">
                Services
              </p>
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="flex items-center justify-between px-2 py-2.5 text-sm text-peak-grey/70 hover:text-peak-teal transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {s.label}
                  <svg className="w-3.5 h-3.5 text-peak-grey/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} className="pt-2 mt-2 space-y-1">
                {[...navLinks, { href: "/contact", label: "Contact" }].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="flex items-center justify-between px-2 py-2.5 text-sm text-peak-grey/70 hover:text-peak-teal transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                    <svg className="w-3.5 h-3.5 text-peak-grey/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
              <div className="pt-3 mt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-2 py-2 text-sm text-peak-grey/40 hover:text-peak-teal transition-colors">
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
