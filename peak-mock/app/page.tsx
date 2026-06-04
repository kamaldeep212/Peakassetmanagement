import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import StatsMarquee from "@/components/StatsMarquee";
import Testimonials from "@/components/Testimonials";
import TransactionCard from "@/components/TransactionCard";
import ResearchCard from "@/components/ResearchCard";
import CompanyLogo from "@/components/CompanyLogo";
import Reveal from "@/components/Reveal";
import { transactions } from "@/data/transactions";
import { researchItems } from "@/data/research";
import { team } from "@/data/team";

const pillars = [
  {
    title: "We co-invest",
    body: "Every opportunity carries our own capital. Our interests are aligned with yours, because we back the same deals we recommend.",
  },
  {
    title: "Deep sector expertise",
    body: "Resources, technology, biotech and energy. We meet management, assess the business and pressure-test every opportunity before we commit.",
  },
  {
    title: "Beyond capital",
    body: "We stay in your corner after the raise: investor relations, aftermarket support, conferences and access to a 36,000-strong investor community.",
  },
];

const services = [
  {
    title: "Equity Capital Markets",
    body: "Placements, IPOs, pre-IPO and private raises for emerging and listed companies.",
    href: "/services/equity-capital-markets",
    cta: "Learn more",
  },
  {
    title: "Corporate Advisory",
    body: "M&A, strategy, investor relations and post-listing support. Corporates need more than capital.",
    href: "/services/corporate-advisory",
    cta: "Learn more",
  },
  {
    title: "Research",
    body: "Institutional-grade company and sector research and desk notes.",
    href: "/research",
    cta: "View research",
  },
];

const ArrowDiag = () => (
  <svg
    className="w-4 h-4 shrink-0"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.75}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
  </svg>
);

export default function Home() {
  const featured = transactions.slice(0, 6);
  const featuredTx = featured[0];
  const restTx = featured.slice(1, 5);
  const latestResearch = researchItems.slice(0, 3);

  return (
    <>
      <Header />
      <main>

        {/* ── HERO ── */}
        <HeroSection />

        {/* ── KINETIC STAT MARQUEE ── */}
        <StatsMarquee />

        {/* ── SERVICES (numbered vertical list) ── */}
        <section
          className="py-24"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 items-start">

              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.22em] mb-4">
                    What we do
                  </span>
                  <h2 className="text-3xl font-bold text-peak-white tracking-tight">
                    Our services
                  </h2>
                </div>
              </Reveal>

              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {services.map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.09}>
                    <Link
                      href={s.href}
                      className="group flex items-start gap-7 py-9 hover:pl-1 transition-all duration-300"
                    >
                      <span className="text-[11px] font-bold text-peak-teal/30 tabular-nums shrink-0 mt-1.5 group-hover:text-peak-teal transition-colors tracking-wider">
                        0{i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-semibold text-peak-white group-hover:text-peak-teal transition-colors mb-1.5 tracking-tight">
                          {s.title}
                        </h3>
                        <p className="text-peak-grey/55 text-sm leading-relaxed">{s.body}</p>
                      </div>
                      <span className="text-peak-grey/20 group-hover:text-peak-teal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1">
                        <ArrowDiag />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TWO PATHS (full-bleed, no max-w) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <Reveal direction="left" className="h-full">
            <Link
              href="/services/equity-capital-markets"
              className="group flex flex-col p-10 sm:p-14 lg:p-20 min-h-[300px] relative overflow-hidden"
              style={{
                background: "rgba(0,144,156,0.055)",
                borderRight: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "rgba(0,144,156,0.04)" }}
              />
              <span className="text-[10px] font-bold text-peak-teal/50 uppercase tracking-[0.22em] mb-6">
                For corporates
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-peak-white mb-3 tracking-tight flex-1">
                Raising capital?
              </h3>
              <p className="text-peak-grey/55 text-sm mb-7 max-w-[40ch] leading-relaxed">
                Capital raising, IPOs and corporate advisory for emerging and listed companies.
              </p>
              <span className="flex items-center gap-2 text-sm font-semibold text-peak-teal group-hover:gap-3 transition-all">
                Explore corporate services
                <ArrowDiag />
              </span>
            </Link>
          </Reveal>

          <Reveal direction="right" className="h-full">
            <Link
              href="/invest"
              className="group flex flex-col p-10 sm:p-14 lg:p-20 min-h-[300px] relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.015)" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "rgba(255,255,255,0.015)" }}
              />
              <span className="text-[10px] font-bold text-peak-grey/30 uppercase tracking-[0.22em] mb-6">
                For investors
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-peak-white mb-3 tracking-tight flex-1">
                Looking to invest?
              </h3>
              <p className="text-peak-grey/55 text-sm mb-7 max-w-[40ch] leading-relaxed">
                Access exclusive, co-invested opportunities and institutional-grade research.
              </p>
              <span className="flex items-center gap-2 text-sm font-semibold text-peak-teal group-hover:gap-3 transition-all">
                Invest with us
                <ArrowDiag />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* ── OUR INVESTMENT APPROACH (triangle layout) ── */}
        <section
          className="py-24 relative overflow-hidden"
          style={{ background: "#090b0a", borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          {/* Atmospheric background gradients */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/4 top-0 w-96 h-96 opacity-[0.06]"
              style={{ background: "radial-gradient(circle, #00909C, transparent 70%)" }} />
            <div className="absolute right-1/4 bottom-0 w-80 h-80 opacity-[0.04]"
              style={{ background: "radial-gradient(circle, #00909C, transparent 70%)" }} />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section heading */}
            <Reveal>
              <h2 className="text-center text-2xl sm:text-3xl font-bold text-peak-white tracking-tight uppercase mb-14">
                Our Investment Approach
              </h2>
            </Reveal>

            {/* PEAK — top node */}
            <Reveal>
              <div className="text-center max-w-sm mx-auto mb-10">
                <p className="text-[11px] font-bold text-peak-teal uppercase tracking-[0.22em] mb-4">
                  Peak
                </p>
                <p className="text-peak-grey/65 text-sm leading-relaxed">
                  Given our co-invest mandate, we pursue corporate opportunities that we only invest in, once qualified through strict due-diligence. Aligning us with the Investor and Corporates.
                </p>
              </div>
            </Reveal>

            {/* Triangle logo */}
            <Reveal delay={0.1}>
              <div className="flex justify-center mb-10">
                <svg viewBox="0 0 200 178" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-44 h-44 sm:w-52 sm:h-52">
                  <defs>
                    <linearGradient id="peak-tri" x1="100" y1="10" x2="100" y2="170" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#7AE8F2" />
                      <stop offset="100%" stopColor="#00909C" />
                    </linearGradient>
                  </defs>
                  {/* Right side — drawn first, sits under */}
                  <path d="M100 17 L187 164" stroke="url(#peak-tri)" strokeWidth="35" strokeLinecap="round" />
                  {/* Left side — drawn second, sits over right at top */}
                  <path d="M13 164 L100 17"  stroke="url(#peak-tri)" strokeWidth="35" strokeLinecap="round" />
                  {/* Bottom — drawn last, sits over both at base corners */}
                  <path d="M13 164 L187 164" stroke="url(#peak-tri)" strokeWidth="35" strokeLinecap="round" />
                  {/* Hollow centre cutout */}
                  <path d="M100 60 L158 158 L42 158 Z" fill="#090b0a" />
                </svg>
              </div>
            </Reveal>

            {/* INVESTORS + CORPORATES — bottom two nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16">
              <Reveal direction="left">
                <div className="text-center sm:text-left">
                  <p className="text-[11px] font-bold text-peak-teal uppercase tracking-[0.22em] mb-4">
                    Investors
                  </p>
                  <p className="text-peak-grey/65 text-sm leading-relaxed">
                    Peak de-risks traditional high-risk investments and seeks highly scalable and growing companies. Our due-diligence usually spans 4–6 months, with an investment decision made only when we are comfortable to put our own capital in right alongside you.
                  </p>
                </div>
              </Reveal>
              <Reveal direction="right">
                <div className="text-center sm:text-right">
                  <p className="text-[11px] font-bold text-peak-teal uppercase tracking-[0.22em] mb-4">
                    Corporates
                  </p>
                  <p className="text-peak-grey/65 text-sm leading-relaxed">
                    Peak works closely with you across the corporate lifecycle. In addition to raising capital, we help strategically by facilitating M&amp;A&apos;s and JV&apos;s, as well as providing strategic advisory and on-market support.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── FEATURED TRANSACTIONS (asymmetric grid) ── */}
        <section
          className="py-24"
          style={{
            background: "#0d0f0e",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <Reveal>
                <div>
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.22em] mb-3">
                    Track record
                  </span>
                  <h2 className="text-3xl font-bold text-peak-white tracking-tight">
                    A track record that speaks for itself
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <Link
                  href="/transactions"
                  className="text-sm font-semibold text-peak-teal hover:text-peak-teal-bright transition-colors flex items-center gap-1.5 shrink-0"
                >
                  View all
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </Reveal>
            </div>

            {/* Asymmetric grid: featured large card + 4 regular */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr_1fr] gap-4">
              {/* Featured large card */}
              <Reveal className="lg:row-span-2">
                <div
                  className="h-full rounded-xl p-7 flex flex-col relative overflow-hidden group hover:border-peak-teal/30 transition-colors"
                  style={{
                    background: "rgba(0,144,156,0.06)",
                    border: "1px solid rgba(0,144,156,0.18)",
                    minHeight: "280px",
                  }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(0,144,156,0.12) 0%, transparent 70%)" }}
                  />
                  <div className="mb-5">
                    <CompanyLogo
                      domain={featuredTx.domain}
                      ticker={featuredTx.ticker}
                      size={48}
                      className="rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-peak-white tracking-tight mb-1">{featuredTx.company}</h3>
                  <p className="text-peak-grey/45 text-xs mb-6">ASX: {featuredTx.ticker}</p>

                  <div className="space-y-3 flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-peak-grey/45">Sector</span>
                      <span className="text-peak-grey">{featuredTx.sector}</span>
                    </div>
                    <div className="h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
                    <div className="flex justify-between text-sm">
                      <span className="text-peak-grey/45">Role</span>
                      <span className="text-peak-grey text-right max-w-[55%] leading-snug">{featuredTx.role}</span>
                    </div>
                    <div className="h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
                    <div className="flex justify-between text-sm">
                      <span className="text-peak-grey/45">Date</span>
                      <span className="text-peak-grey">{featuredTx.date}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(0,144,156,0.15)" }}>
                    <span className="text-3xl font-bold text-peak-teal tracking-tight">{featuredTx.amount}</span>
                    <span className="text-xs text-peak-grey/40 ml-2">raised</span>
                  </div>
                </div>
              </Reveal>

              {/* 4 regular cards */}
              {restTx.map((tx, i) => (
                <Reveal key={tx.id} delay={i * 0.07}>
                  <TransactionCard tx={tx} />
                </Reveal>
              ))}

              {/* View all CTA tile */}
              <Reveal delay={0.28}>
                <Link
                  href="/transactions"
                  className="group flex flex-col items-center justify-center rounded-xl p-7 text-center min-h-[140px] hover:border-peak-teal/25 transition-all"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px dashed rgba(255,255,255,0.08)",
                  }}
                >
                  <span className="text-sm font-semibold text-peak-teal/60 group-hover:text-peak-teal transition-colors mb-1">
                    View all transactions
                  </span>
                  <span className="text-peak-grey/30 text-xs">300+ deals on record</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── LATEST RESEARCH ── */}
        <section
          className="py-24"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <Reveal>
                <div>
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.22em] mb-3">
                    Research
                  </span>
                  <h2 className="text-3xl font-bold text-peak-white tracking-tight">
                    Bespoke analysis, made simple
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <Link
                  href="/research"
                  className="text-sm font-semibold text-peak-teal hover:text-peak-teal-bright transition-colors flex items-center gap-1.5 shrink-0"
                >
                  View all
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </Reveal>
            </div>

            {/* 2-col + 1 stacked asymmetric */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4">
              <Reveal>
                <ResearchCard item={latestResearch[0]} />
              </Reveal>
              <div className="grid grid-rows-2 gap-4">
                {latestResearch.slice(1).map((item, i) => (
                  <Reveal key={item.id} delay={(i + 1) * 0.1}>
                    <ResearchCard item={item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TEAM (horizontal stacked list) ── */}
        <section
          className="py-24"
          style={{
            background: "#0d0f0e",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-16 items-start">

              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.22em] mb-4">
                    The team
                  </span>
                  <h2 className="text-3xl font-bold text-peak-white tracking-tight mb-4">
                    Experience you can bank on
                  </h2>
                  <p className="text-peak-grey/55 text-sm leading-relaxed">
                    Senior experience from Macquarie Bank, with a track record across the ASX and Canadian exchanges.
                  </p>
                  <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="text-xl font-bold text-peak-white">2013</div>
                    <div className="text-[11px] text-peak-grey/35 uppercase tracking-wider mt-0.5">Founded · Melbourne</div>
                  </div>
                </div>
              </Reveal>

              {/* Stacked horizontal team rows */}
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {team.map((m, i) => (
                  <Reveal key={m.id} delay={i * 0.09}>
                    <div className="group py-7 flex items-start gap-5">
                      {/* Avatar */}
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          background: "rgba(0,144,156,0.08)",
                          border: "1px solid rgba(0,144,156,0.18)",
                        }}
                      >
                        <span className="text-peak-teal font-bold">
                          {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-1.5">
                          <div>
                            <h3 className="text-peak-white font-semibold tracking-tight">{m.name}</h3>
                            <p className="text-peak-teal text-xs mt-0.5">{m.title}</p>
                          </div>
                          {m.linkedin && (
                            <a
                              href={m.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-peak-grey/25 hover:text-peak-teal transition-colors shrink-0 mt-0.5"
                              aria-label={`${m.name} on LinkedIn`}
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                              </svg>
                            </a>
                          )}
                        </div>
                        {/* Truncated bio — first sentence only */}
                        <p className="text-peak-grey/50 text-xs leading-relaxed line-clamp-2">
                          {m.bio}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <Testimonials />

        {/* ── CLOSING CTA ── */}
        <section
          className="py-24"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-end">
              <Reveal>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.22em] mb-5">
                  Get in touch
                </span>
                <h2
                  className="font-bold text-peak-white tracking-tighter leading-[0.9]"
                  style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
                >
                  Let&apos;s talk.
                </h2>
                <p className="text-peak-grey/55 mt-5 text-lg max-w-[50ch] leading-relaxed">
                  Whether you&apos;re raising capital or looking to invest, we co-invest alongside you.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                  <Link
                    href="/invest"
                    className="px-7 py-3.5 bg-peak-teal text-white font-semibold rounded-lg text-sm hover:bg-peak-teal-bright transition-colors text-center"
                  >
                    Invest With Us
                  </Link>
                  <Link
                    href="/contact"
                    className="px-7 py-3.5 border text-peak-grey font-semibold rounded-lg text-sm hover:border-peak-teal/50 hover:text-peak-teal transition-colors text-center"
                    style={{ borderColor: "rgba(255,255,255,0.1)" }}
                  >
                    Contact
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
