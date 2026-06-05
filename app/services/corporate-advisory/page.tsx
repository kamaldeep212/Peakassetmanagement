import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Link from "next/link";

const advisoryServices = [
  { n: "01", title: "Capital raisings",             body: "Public and private — managing the full process from structuring through to close." },
  { n: "02", title: "Wholesale & retail distribution", body: "Access to our 36,000-strong investor community across both channels." },
  { n: "03", title: "Business strategy",            body: "From early-stage business model clarity to pre-IPO restructuring and positioning." },
  { n: "04", title: "Investor relations",           body: "Ongoing shareholder communication, analyst briefings and market positioning." },
  { n: "05", title: "Divestments & exits",          body: "Structured exit processes for shareholders, founders and cornerstone investors." },
  { n: "06", title: "Investor roadshows",           body: "Domestic and international roadshows, presentations and one-on-one scheduling." },
  { n: "07", title: "M&A & joint ventures",         body: "Buy-side and sell-side advisory across mergers, acquisitions and JV facilitation." },
  { n: "08", title: "Balance-sheet financing",      body: "Convertible notes, debt facilities and hybrid structures across company stages." },
  { n: "09", title: "Board appointments",           body: "Identification, introduction and onboarding of key board and executive talent." },
  { n: "10", title: "Aftermarket support",          body: "Post-transaction price discovery, liquidity support and ongoing investor access." },
];

const dueDiligenceSteps = [
  { phase: "Months 1–2", title: "Initial assessment", body: "Management meetings, sector analysis and preliminary investment thesis construction." },
  { phase: "Months 2–4", title: "Deep diligence",     body: "Financial model review, competitive analysis, reference checks and site visits." },
  { phase: "Months 4–6", title: "Commitment",         body: "Investment committee sign-off. Peak commits capital alongside the transaction." },
];

export default function CorporateAdvisoryPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Corporate Advisory"
          heading="Strategy across the corporate lifecycle."
          sub="Corporates need more than just capital. We provide strategic advice before, during and long after a transaction."
        />

        {/* Why advisory */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-16">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Our mandate</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight">
                    Raising capital<br />is the start,<br />not the finish.
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-peak-grey/60 text-lg leading-relaxed max-w-[56ch] pt-1">
                  We work alongside management on strategy, structure and stakeholder communication — before, during and long after a transaction. Our co-invest mandate means we only take on opportunities we believe in enough to back ourselves.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Advisory services — numbered list */}
        <section className="py-24" style={{ background: "#0d0f0e" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Services</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight">
                    Ten ways<br />we advise
                  </h2>
                </div>
              </Reveal>
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {advisoryServices.map((s, i) => (
                  <Reveal key={s.n} delay={Math.min(i * 0.05, 0.35)}>
                    <div className="py-6 flex items-start gap-7">
                      <span className="text-[11px] font-bold text-peak-teal/30 tabular-nums shrink-0 mt-1 tracking-wider">{s.n}</span>
                      <div>
                        <h3 className="text-sm font-semibold text-peak-white tracking-tight mb-1">{s.title}</h3>
                        <p className="text-peak-grey/50 text-sm leading-relaxed">{s.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How we work — 3-phase timeline */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Process</span>
              <h2 className="text-2xl font-bold text-peak-white tracking-tight mb-12">How we work</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 relative">
              {/* connector line */}
              <div className="hidden sm:block absolute top-5 left-[16.67%] right-[16.67%] h-px" style={{ background: "rgba(0,144,156,0.2)" }} />
              {dueDiligenceSteps.map((step, i) => (
                <Reveal key={step.phase} delay={i * 0.1}>
                  <div className="relative pt-0 pr-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white relative z-10"
                        style={{ background: "linear-gradient(135deg, #00909C, #1E6FB0)" }}>
                        {i + 1}
                      </div>
                      <span className="text-[10px] font-semibold text-peak-teal/50 uppercase tracking-wider">{step.phase}</span>
                    </div>
                    <h3 className="text-base font-semibold text-peak-white tracking-tight mb-2">{step.title}</h3>
                    <p className="text-peak-grey/55 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-24" style={{ background: "#0d0f0e" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 items-center">
              <Reveal>
                <div>
                  <svg className="w-8 h-8 text-peak-teal/25 mb-6" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4V8zm14 0c-4.4 0-8 3.6-8 16v8h8v-8h-4c0-2.2 1.8-4 4-4V8z"/>
                  </svg>
                  <blockquote className="text-xl text-peak-grey leading-relaxed italic mb-8 max-w-[54ch]">
                    &ldquo;[Placeholder — pending Peak&apos;s approved wording.] Peak&apos;s support has been invaluable from our Series A through to listing. They genuinely understand our space and stayed in our corner long after the capital was raised.&rdquo;
                  </blockquote>
                  <div>
                    <p className="font-semibold text-peak-white">Bridget Loudon</p>
                    <p className="text-sm text-peak-teal mt-0.5">CEO & Founder, Expert360</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="rounded-xl p-8" style={{ background: "rgba(0,144,156,0.05)", border: "1px solid rgba(0,144,156,0.12)" }}>
                  <p className="text-[11px] font-semibold text-peak-grey/30 uppercase tracking-[0.18em] mb-6">Peak&apos;s co-invest record</p>
                  {[
                    { v: "4–6 months", l: "Due diligence period" },
                    { v: "$1B+",       l: "Capital committed alongside clients" },
                    { v: "100%",       l: "Deals backed with Peak capital" },
                  ].map((s) => (
                    <div key={s.l} className="py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <div className="text-xl font-bold text-peak-white tracking-tight">{s.v}</div>
                      <div className="text-xs text-peak-grey/40 mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl font-bold text-peak-white tracking-tighter leading-[0.95]">
                  Let&apos;s build your next chapter.
                </h2>
                <p className="mt-4 text-peak-grey/55 max-w-[46ch] leading-relaxed">Whether you&apos;re pre-IPO or already listed, we&apos;re built for the long game.</p>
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
