"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ResearchCard from "@/components/ResearchCard";
import DownloadModal from "@/components/DownloadModal";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { researchItems, ResearchSector } from "@/data/research";

const sectors: (ResearchSector | "All")[] = ["All", "Mining", "Technology", "Defence", "Biotech"];

const coverageGroups = [
  {
    label: "Company overview",
    items: ["Key investment highlights", "Rerating catalysts", "Company risks", "Shareholding pattern", "Management & governance"],
  },
  {
    label: "Industry overview",
    items: ["Market dynamics", "Market growth", "Strategic positioning"],
  },
  {
    label: "Valuation",
    items: ["Peer comparison", "Valuation methodology"],
  },
];

export default function ResearchPage() {
  const [activeSector, setActiveSector] = useState<ResearchSector | "All">("All");
  const [showModal, setShowModal] = useState(false);

  const filtered = activeSector === "All" ? researchItems : researchItems.filter((r) => r.sector === activeSector);

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Research"
          heading="Institutional-grade analysis on the companies we back."
          sub="Bespoke research across mining, technology, defence and biotech — every report tied to a co-invested position."
        />

        {/* Coverage — sticky split */}
        <section className="py-24" style={{ background: "#0d0f0e", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Coverage</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight">
                    What every<br />report covers
                  </h2>
                </div>
              </Reveal>
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {coverageGroups.map((g, gi) => (
                  <Reveal key={g.label} delay={gi * 0.1}>
                    <div className="py-8 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6">
                      <h3 className="text-sm font-semibold text-peak-teal tracking-tight">{g.label}</h3>
                      <ul className="space-y-2">
                        {g.items.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-peak-grey/60">
                            <span className="w-1 h-1 rounded-full bg-peak-teal/50 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Library */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header + filters */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
              <Reveal>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-3">Library</span>
                <h2 className="text-2xl font-bold text-peak-white tracking-tight">Research library</h2>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="flex flex-wrap gap-2">
                  {sectors.map((s) => (
                    <button
                      key={s}
                      onClick={() => setActiveSector(s)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
                        activeSector === s
                          ? "border-peak-teal bg-peak-teal/12 text-peak-teal"
                          : "border-white/10 text-peak-grey/50 hover:border-peak-teal/30 hover:text-peak-grey"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] gap-4"
              >
                {filtered.length === 0 ? (
                  <div className="col-span-3 py-20 text-center text-peak-grey/30 text-sm">
                    No research items for this sector yet.
                  </div>
                ) : (
                  filtered.map((item) => (
                    <ResearchCard key={item.id} item={item} onDownload={() => setShowModal(true)} />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24" style={{ background: "#0d0f0e", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end">
              <Reveal>
                <h2 className="text-3xl font-bold text-peak-white tracking-tighter leading-[0.95]">
                  Want research on the companies we back?
                </h2>
                <p className="mt-4 text-peak-grey/55 max-w-[46ch] leading-relaxed">
                  Register as an investor to receive our latest research notes and deal updates.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/invest" className="inline-block px-7 py-3.5 bg-peak-teal text-white font-semibold rounded-lg hover:bg-peak-teal-bright transition-colors text-sm whitespace-nowrap">
                  Invest With Us
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {showModal && <DownloadModal onClose={() => setShowModal(false)} />}
    </>
  );
}
