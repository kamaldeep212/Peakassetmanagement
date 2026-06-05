import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";

const whyPoints = [
  {
    n: "01",
    title: "Special opportunities",
    body: "Hand-selected corporate opportunities, offered to our community only when we invest ourselves. Not available through a broker or a platform.",
  },
  {
    n: "02",
    title: "Aligned interests",
    body: "We do the heavy lifting and put our own capital in alongside yours. Our due diligence typically spans four to six months.",
  },
  {
    n: "03",
    title: "Ongoing insight",
    body: "Daily market commentary, research notes and access to our seminars, conferences and webinars across the year.",
  },
];

const steps = [
  { n: "1", title: "Register interest", body: "Complete the form below. We keep your profile on file for relevant opportunities." },
  { n: "2", title: "We get to know you", body: "A brief conversation about your goals, sectors and investor profile." },
  { n: "3", title: "Access opportunities", body: "We reach out when a deal matches your profile — only when Peak is investing too." },
];

export default function InvestPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Invest With Us"
          heading="Access opportunities we invest in ourselves."
          sub="Join Peak's community of 36,000+ investors. We only bring deals to our community when we're co-investing alongside you."
        />

        {/* Why — sticky split */}
        <section className="py-24" style={{ background: "#0d0f0e", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Why Peak</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight">
                    Three reasons<br />investors choose us
                  </h2>
                </div>
              </Reveal>
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {whyPoints.map((p, i) => (
                  <Reveal key={p.n} delay={i * 0.1}>
                    <div className="py-9 flex items-start gap-7">
                      <span className="text-[11px] font-bold text-peak-teal/30 tabular-nums shrink-0 mt-1 tracking-wider">{p.n}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-peak-white tracking-tight mb-2">{p.title}</h3>
                        <p className="text-peak-grey/55 text-sm leading-relaxed max-w-[56ch]">{p.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Process</span>
              <h2 className="text-2xl font-bold text-peak-white tracking-tight mb-12">How it works</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 relative">
              {/* connector line desktop */}
              <div className="hidden sm:block absolute top-5 left-[16.67%] right-[16.67%] h-px" style={{ background: "rgba(0,144,156,0.18)" }} />
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 relative z-10"
                      style={{ background: "linear-gradient(135deg, #00909C, #1E6FB0)" }}
                    >
                      {s.n}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-base font-semibold text-peak-white tracking-tight mb-1.5">{s.title}</h3>
                      <p className="text-peak-grey/55 text-sm leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Form — split */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Register</span>
                  <h2 className="text-2xl font-bold text-peak-white tracking-tight leading-tight mb-5">
                    Register your interest
                  </h2>
                  <p className="text-peak-grey/55 text-sm leading-relaxed max-w-[42ch] mb-8">
                    Tell us about yourself and what you&apos;re looking for. We&apos;ll be in touch when a deal matches your profile.
                  </p>

                  <div className="space-y-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.5rem" }}>
                    {[
                      { v: "36,000+", l: "Investor community" },
                      { v: "$1B+",    l: "Capital deployed" },
                      { v: "2013",    l: "Founded in Melbourne" },
                    ].map((s) => (
                      <div key={s.l} className="flex items-baseline gap-3">
                        <span className="text-lg font-bold text-peak-white tabular-nums">{s.v}</span>
                        <span className="text-xs text-peak-grey/40">{s.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-xl p-8" style={{ background: "rgba(13,15,14,0.8)", border: "1px solid rgba(255,255,255,0.07)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}>
                  <LeadForm variant="invest" />
                </div>
                <p className="mt-5 text-xs text-peak-grey/30 leading-relaxed">
                  General advice only. By registering you&apos;ll receive communications from Peak; see our{" "}
                  <a href="/privacy" className="underline hover:text-peak-teal transition-colors">Privacy Policy</a> and{" "}
                  <a href="/fsg" className="underline hover:text-peak-teal transition-colors">FSG</a>.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
