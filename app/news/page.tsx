"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { newsItems, NewsType } from "@/data/news";

const types: (NewsType | "All")[] = ["All", "Video", "Article"];

const PlayIcon = () => (
  <svg className="w-5 h-5 text-peak-teal ml-0.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const DocIcon = () => (
  <svg className="w-6 h-6 text-peak-grey/15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
  </svg>
);

export default function NewsPage() {
  const [activeType, setActiveType] = useState<NewsType | "All">("All");

  const filtered = activeType === "All" ? newsItems : newsItems.filter((n) => n.type === activeType);
  const [featured, ...rest] = filtered;

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="News & Media"
          heading="Insight from the desk."
          sub="Interviews, presentations and market commentary — direct from the Peak investment team."
        />

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Filter */}
            <Reveal>
              <div className="flex flex-wrap gap-2 mb-10">
                {types.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveType(t)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
                      activeType === t
                        ? "border-peak-teal bg-peak-teal/10 text-peak-teal"
                        : "border-white/10 text-peak-grey/50 hover:border-peak-teal/30 hover:text-peak-grey"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeType}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {filtered.length === 0 ? (
                  <div className="py-24 text-center text-peak-grey/25 text-sm">No items found.</div>
                ) : (
                  <div className="space-y-4">
                    {/* Featured first item — large */}
                    {featured && (
                      <div
                        className="rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_420px]"
                        style={{ background: "rgba(13,15,14,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}
                      >
                        {/* Thumbnail */}
                        <div className="aspect-video lg:aspect-auto lg:min-h-70 relative flex items-center justify-center"
                          style={{ background: "linear-gradient(135deg, #0d1512, #0C0E0D)" }}>
                          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(0,144,156,1) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
                          {featured.youtubeId ? (
                            <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(0,144,156,0.15)", border: "1px solid rgba(0,144,156,0.3)" }}>
                              <PlayIcon />
                            </div>
                          ) : (
                            <div className="relative z-10"><DocIcon /></div>
                          )}
                        </div>
                        {/* Content */}
                        <div className="p-8 flex flex-col">
                          <div className="flex items-center gap-2.5 mb-4">
                            <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${featured.type === "Video" ? "bg-peak-teal/10 text-peak-teal" : "bg-white/5 text-peak-grey/50"}`}>
                              {featured.type}
                            </span>
                            <span className="text-xs text-peak-grey/30">{featured.date}</span>
                          </div>
                          <h2 className="text-xl font-bold text-peak-white tracking-tight leading-snug mb-3 flex-1">
                            {featured.title}
                          </h2>
                          <p className="text-peak-grey/55 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                          <button className="self-start flex items-center gap-2 text-sm font-semibold text-peak-teal hover:text-peak-teal-bright transition-colors">
                            {featured.type === "Video" ? "Watch" : "Read"}
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Remaining — 2-col asymmetric */}
                    {rest.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] gap-4">
                        {rest.map((item, i) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06, duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="rounded-xl overflow-hidden group cursor-pointer"
                            style={{ background: "rgba(13,15,14,0.6)", border: "1px solid rgba(255,255,255,0.05)" }}
                          >
                            {/* Thumbnail */}
                            <div className="aspect-video relative flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0d1512, #0C0E0D)" }}>
                              {item.youtubeId ? (
                                <div className="w-11 h-11 rounded-full flex items-center justify-center transition-colors" style={{ background: "rgba(0,144,156,0.12)", border: "1px solid rgba(0,144,156,0.2)" }}>
                                  <PlayIcon />
                                </div>
                              ) : (
                                <DocIcon />
                              )}
                            </div>
                            {/* Content */}
                            <div className="p-5">
                              <div className="flex items-center gap-2 mb-2.5">
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${item.type === "Video" ? "bg-peak-teal/10 text-peak-teal" : "bg-white/4 text-peak-grey/40"}`}>
                                  {item.type}
                                </span>
                                <span className="text-[10px] text-peak-grey/30">{item.date}</span>
                              </div>
                              <h3 className="text-sm font-semibold text-peak-white leading-snug mb-2 group-hover:text-peak-teal transition-colors">
                                {item.title}
                              </h3>
                              <p className="text-peak-grey/45 text-xs leading-relaxed line-clamp-2">{item.excerpt}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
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
