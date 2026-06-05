import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TransactionCard from "@/components/TransactionCard";
import Link from "next/link";
import { transactions } from "@/data/transactions";

const offerings = [
  { n: "01", title: "Placements",                       body: "Institutional and sophisticated investor placements across all sectors and stages." },
  { n: "02", title: "IPOs",                             body: "End-to-end IPO management from pre-lodgement to listing day and aftermarket support." },
  { n: "03", title: "Pre-IPO & private raises",         body: "Growth capital for founders preparing for a public listing or private expansion." },
  { n: "04", title: "Convertible notes",                body: "Flexible debt instruments bridging companies to their next equity milestone." },
  { n: "05", title: "On-market support",                body: "Aftermarket liquidity, block trades and strategic on-market buying programs." },
  { n: "06", title: "Investor communication",           body: "Share-price discovery, roadshows and continuous disclosure advisory." },
];

const exchanges = [
  { code: "ASX",   name: "Australian Securities Exchange" },
  { code: "TSX.V", name: "TSX Venture Exchange" },
  { code: "CSE",   name: "Canadian Securities Exchange" },
];

export default function ECMPage() {
  const featured = transactions.filter(t => t.role === "Lead Manager" || t.role === "Joint Lead Manager").slice(0, 4);

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Equity Capital Markets"
          heading="Capital that moves with conviction."
          sub="We connect forward-thinking businesses with the capital to grow — and we invest alongside you."
        />

        {/* Pre-IPO / Listed split */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <Reveal>
                <div>
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Pre-IPO & unlisted</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight mb-4">
                    From founders to the floor
                  </h2>
                  <p className="text-peak-grey/60 leading-relaxed text-sm max-w-[52ch]">
                    We help founders raise the growth capital they need, drawing on our network of global investors. When the time is right, we manage a smooth transition to the ASX — supporting marketing, roadshows and corporate advice along the way.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div>
                  <span className="block text-[11px] font-semibold text-peak-grey/30 uppercase tracking-[0.2em] mb-4">Listed companies</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight mb-4">
                    Capital for your next stage
                  </h2>
                  <p className="text-peak-grey/60 leading-relaxed text-sm max-w-[52ch]">
                    For companies already on the ASX, we connect you with our investor community to fund your next stage of growth. Our track record in raising capital efficiently — across all market conditions — makes Peak a straightforward choice.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Offerings — numbered list */}
        <section className="py-24" style={{ background: "#0d0f0e" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">What we offer</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight">
                    Six ways<br />we raise capital
                  </h2>
                </div>
              </Reveal>
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {offerings.map((o, i) => (
                  <Reveal key={o.n} delay={i * 0.07}>
                    <div className="py-7 flex items-start gap-7">
                      <span className="text-[11px] font-bold text-peak-teal/30 tabular-nums shrink-0 mt-1 tracking-wider">{o.n}</span>
                      <div>
                        <h3 className="text-base font-semibold text-peak-white tracking-tight mb-1">{o.title}</h3>
                        <p className="text-peak-grey/55 text-sm leading-relaxed">{o.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Markets */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-14 items-end">
              <Reveal>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Markets</span>
                <h2 className="text-2xl font-bold text-peak-white tracking-tight mb-4">Australian & North American markets</h2>
                <p className="text-peak-grey/60 text-sm leading-relaxed max-w-[54ch]">
                  We provide equity financing across pre-IPO, IPO and placement stages, with dual-listing capability on the ASX, TSX.V and CSE. We see a real opportunity in helping Australian companies expand their presence in North American markets.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="flex gap-3">
                  {exchanges.map((ex) => (
                    <div key={ex.code} className="text-center px-5 py-4 rounded-xl" style={{ background: "rgba(0,144,156,0.06)", border: "1px solid rgba(0,144,156,0.15)" }}>
                      <div className="text-base font-bold text-peak-white tracking-tight">{ex.code}</div>
                      <div className="text-[10px] text-peak-grey/35 mt-1 whitespace-nowrap">{ex.name}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Recent transactions */}
        <section className="py-24" style={{ background: "#0d0f0e" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <Reveal>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-3">Track record</span>
                <h2 className="text-2xl font-bold text-peak-white tracking-tight">Recent raises</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/transactions" className="text-sm font-medium text-peak-teal hover:text-peak-teal-bright transition-colors flex items-center gap-1.5">
                  View all
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featured.map((tx, i) => (
                <Reveal key={tx.id} delay={i * 0.08}>
                  <TransactionCard tx={tx} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl font-bold text-peak-white tracking-tighter leading-[0.95]">Raising capital?</h2>
                <p className="mt-4 text-peak-grey/55 max-w-[46ch] leading-relaxed">We invest in the deals we take on. Tell us about your company.</p>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/contact" className="inline-block px-7 py-3.5 bg-peak-teal text-white font-semibold rounded-lg hover:bg-peak-teal-bright transition-colors text-sm">
                  Talk to us
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
