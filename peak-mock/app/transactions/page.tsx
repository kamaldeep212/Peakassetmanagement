"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { transactions, Sector, Role } from "@/data/transactions";
import CompanyLogo from "@/components/CompanyLogo";

const allSectors: Sector[] = ["Mining", "Technology", "Defence", "Biotech", "Energy"];
const allRoles: Role[] = ["Lead Manager", "Joint Lead Manager", "Cornerstone Investor", "Corporate Advisor", "Research Coverage"];
const allYears = [...new Set(transactions.map((t) => t.year))].sort((a, b) => b - a);

type Filter = { sector: Sector | "All"; role: Role | "All"; year: number | "All" };

const roleColor: Record<string, string> = {
  "Lead Manager":         "text-peak-teal bg-peak-teal/10 border-peak-teal/20",
  "Joint Lead Manager":   "text-peak-teal-bright bg-peak-teal/8 border-peak-teal/15",
  "Cornerstone Investor": "text-peak-gold bg-peak-gold/10 border-peak-gold/20",
  "Corporate Advisor":    "text-peak-grey/70 bg-white/4 border-white/8",
  "Research Coverage":    "text-peak-grey/40 bg-white/2 border-white/5",
};

const selectCls = "bg-white/4 border border-white/10 text-peak-grey/70 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-peak-teal transition-colors appearance-none pr-8 cursor-pointer";

export default function TransactionsPage() {
  const [filter, setFilter] = useState<Filter>({ sector: "All", role: "All", year: "All" });

  const filtered = transactions.filter((t) => {
    if (filter.sector !== "All" && t.sector !== filter.sector) return false;
    if (filter.role !== "All" && t.role !== filter.role) return false;
    if (filter.year !== "All" && t.year !== filter.year) return false;
    return true;
  });

  const hasFilter = filter.sector !== "All" || filter.role !== "All" || filter.year !== "All";

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Track record"
          heading="$1B+ raised across 300+ transactions."
          sub="A verifiable record across the ASX and Canadian exchanges, spanning lead management, advisory and cornerstone investment."
        />

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Disclaimer */}
            <Reveal>
              <div className="mb-8 px-4 py-3 rounded-xl flex items-start gap-3" style={{ background: "rgba(216,180,120,0.05)", border: "1px solid rgba(216,180,120,0.15)" }}>
                <svg className="w-3.5 h-3.5 text-peak-gold/50 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs text-peak-gold/60 leading-relaxed">
                  Past performance is not indicative of future performance. The information on this page is general advice only and does not consider your objectives, financial situation or needs.
                </p>
              </div>
            </Reveal>

            {/* Filters */}
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <div className="relative">
                  <select className={selectCls} value={filter.sector} onChange={(e) => setFilter({ ...filter, sector: e.target.value as Sector | "All" })}>
                    <option value="All">All sectors</option>
                    {allSectors.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-peak-grey/30 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </div>
                <div className="relative">
                  <select className={selectCls} value={filter.role} onChange={(e) => setFilter({ ...filter, role: e.target.value as Role | "All" })}>
                    <option value="All">All roles</option>
                    {allRoles.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-peak-grey/30 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </div>
                <div className="relative">
                  <select className={selectCls} value={filter.year} onChange={(e) => setFilter({ ...filter, year: e.target.value === "All" ? "All" : Number(e.target.value) })}>
                    <option value="All">All years</option>
                    {allYears.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                  <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-peak-grey/30 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </div>
                {hasFilter && (
                  <button onClick={() => setFilter({ sector: "All", role: "All", year: "All" })} className="text-xs text-peak-grey/35 hover:text-peak-teal transition-colors">
                    Clear
                  </button>
                )}
                <span className="ml-auto text-xs text-peak-grey/30 tabular-nums">
                  {filtered.length} / {transactions.length}
                </span>
              </div>
            </Reveal>

            {/* Table-style list */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${filter.sector}-${filter.role}-${filter.year}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {/* Column headers */}
                <div className="hidden sm:grid sm:grid-cols-[auto_1fr_auto_auto_auto] gap-x-6 px-4 pb-3 text-[10px] font-semibold text-peak-grey/25 uppercase tracking-[0.18em]" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span>Ticker</span>
                  <span>Company</span>
                  <span>Role</span>
                  <span className="text-right">Raised</span>
                  <span className="text-right">Date</span>
                </div>

                {filtered.length === 0 ? (
                  <div className="py-24 text-center">
                    <p className="text-peak-grey/25 text-sm">No transactions match the selected filters.</p>
                    <button onClick={() => setFilter({ sector: "All", role: "All", year: "All" })} className="mt-4 text-xs text-peak-teal hover:text-peak-teal-bright transition-colors">
                      Clear all filters
                    </button>
                  </div>
                ) : (
                  <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                    {filtered.map((tx, i) => (
                      <motion.div
                        key={tx.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(i * 0.035, 0.25), duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="group grid grid-cols-1 sm:grid-cols-[auto_1fr_auto_auto_auto] gap-x-6 gap-y-2 px-4 py-4 hover:bg-white/2 transition-colors rounded-lg items-center"
                      >
                        {/* Company logo */}
                        <CompanyLogo
                          domain={tx.domain}
                          ticker={tx.ticker}
                          size={36}
                          className="rounded-md shrink-0"
                        />

                        {/* Company */}
                        <div>
                          <p className="text-sm font-medium text-peak-white">{tx.company}</p>
                          <p className="text-xs text-peak-grey/35 mt-0.5 sm:hidden">{tx.sector} · {tx.date}</p>
                        </div>

                        {/* Role pill */}
                        <span className={`hidden sm:inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${roleColor[tx.role] ?? "text-peak-grey/40 bg-white/3 border-white/5"}`}>
                          {tx.role}
                        </span>

                        {/* Amount */}
                        <span className="hidden sm:block text-sm font-bold text-peak-white tabular-nums text-right">
                          {tx.amount}
                        </span>

                        {/* Date */}
                        <span className="hidden sm:block text-xs text-peak-grey/35 text-right whitespace-nowrap">
                          {tx.date}
                        </span>

                        {/* Mobile row 2 */}
                        <div className="sm:hidden col-span-1 flex items-center justify-between">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${roleColor[tx.role] ?? "text-peak-grey/40 bg-white/3 border-white/5"}`}>
                            {tx.role}
                          </span>
                          <span className="text-sm font-bold text-peak-white tabular-nums">{tx.amount}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
