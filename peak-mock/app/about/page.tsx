import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { team } from "@/data/team";

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const stats = [
  { value: "$1B+",      label: "Capital raised" },
  { value: "18",        label: "Companies taken public" },
  { value: "300+",      label: "Transactions" },
  { value: "36,000+",   label: "Investor community" },
  { value: "2013",      label: "Founded in Melbourne" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="About Peak"
          heading="Smart investments. Aligned interests."
          sub="Founded in Melbourne in 2013, Peak Asset Management is a boutique investment management and corporate advisory firm."
        />

        {/* Story + Philosophy — side-by-side */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <Reveal>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Our story</span>
                <p className="text-peak-grey/60 leading-relaxed text-base max-w-[54ch]">
                  Peak Asset Management gives private and institutional investors access to Australia&apos;s most attractive corporate opportunities — each one passing a strict investment process. We only recommend opportunities our investment team personally invests in, and we select the corporates we work with just as carefully.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="block text-[11px] font-semibold text-peak-grey/30 uppercase tracking-[0.2em] mb-4">Co-invest philosophy</span>
                <p className="text-peak-grey/60 leading-relaxed text-base max-w-[54ch]">
                  Our model is simple: we put our own capital into the deals we recommend. Our due diligence typically spans four to six months, and we only commit when we&apos;re comfortable investing right alongside you. It&apos;s the alignment that separates us from the crowd.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Stats band */}
        <section className="py-16" style={{ background: "#0d0f0e", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.07}>
                  <div>
                    <div className="text-2xl font-bold text-peak-white tracking-tight tabular-nums">{s.value}</div>
                    <div className="text-[11px] text-peak-grey/35 uppercase tracking-wider mt-1">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Team — sticky split with full bios */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">The team</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight">
                    Senior experience,<br />aligned incentives.
                  </h2>
                  <p className="mt-4 text-peak-grey/50 text-sm leading-relaxed">
                    Backgrounds spanning Macquarie Bank, Halifax Investment and Asenna Wealth Solutions.
                  </p>
                </div>
              </Reveal>

              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {team.map((m, i) => (
                  <Reveal key={m.id} delay={i * 0.09}>
                    <div className="py-10 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6">
                      {/* Avatar */}
                      <div className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: "rgba(0,144,156,0.08)", border: "1px solid rgba(0,144,156,0.18)" }}>
                        <span className="text-peak-teal font-bold text-base">
                          {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="text-peak-white font-semibold tracking-tight">{m.name}</h3>
                            <p className="text-peak-teal text-xs mt-0.5">{m.title}</p>
                          </div>
                          {m.linkedin && (
                            <a href={m.linkedin} target="_blank" rel="noopener noreferrer"
                              className="text-peak-grey/25 hover:text-peak-teal transition-colors shrink-0"
                              aria-label={`${m.name} on LinkedIn`}>
                              <LinkedInIcon />
                            </a>
                          )}
                        </div>
                        <p className="text-peak-grey/55 text-sm leading-relaxed">{m.bio}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Markets */}
        <section className="py-24" style={{ background: "#0d0f0e" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-14 items-end">
              <Reveal>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Markets</span>
                <h2 className="text-2xl font-bold text-peak-white tracking-tight mb-4">Australian & North American markets</h2>
                <p className="text-peak-grey/55 text-sm leading-relaxed max-w-[54ch]">
                  We&apos;ve listed some of the best-performing emerging companies on the ASX and Canadian exchanges, supported by a 36,000-strong community of institutional, family office, angel and high-net-worth investors.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="flex flex-col gap-3">
                  {[
                    { href: "/transactions", label: "View transactions" },
                    { href: "/contact",      label: "Get in touch" },
                  ].map((l) => (
                    <Link key={l.href} href={l.href}
                      className="inline-block px-6 py-2.5 text-sm font-semibold border text-peak-teal rounded-lg hover:border-peak-teal hover:bg-peak-teal/8 transition-colors text-center"
                      style={{ borderColor: "rgba(0,144,156,0.3)" }}>
                      {l.label}
                    </Link>
                  ))}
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
