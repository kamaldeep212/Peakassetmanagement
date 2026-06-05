import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const sections = [
  {
    heading: "About this guide",
    body: "This Financial Services Guide (FSG) is provided by Peak Asset Management Pty Ltd as a Corporate Authorised Representative (No. 001316978) of LeMessurier Securities Pty Ltd (AFSL 296877). It is designed to help you decide whether to use the financial services we offer.",
  },
  {
    heading: "Services we provide",
    body: "Peak Asset Management provides general financial product advice in relation to equity securities listed on the ASX and Canadian exchanges (TSX.V, CSE). We do not provide personalised financial advice. Our services include research reports, market commentary, and information about capital raisings and investment opportunities.",
  },
  {
    heading: "How we are remunerated",
    body: "Peak Asset Management may receive fees and commissions in connection with capital raisings and transactions in which it acts as lead manager, joint lead manager or corporate adviser. Details of specific remuneration will be disclosed in relevant offer documents. We may also receive ongoing management fees.",
  },
  {
    heading: "Conflicts of interest",
    body: "Peak Asset Management and its principals may hold securities in companies mentioned in research or communications. We manage conflicts through our internal conflict of interest policy, which includes disclosure to clients and, where necessary, declining to act.",
  },
  {
    heading: "Professional indemnity insurance",
    body: "LeMessurier Securities Pty Ltd holds professional indemnity insurance cover as required under the Corporations Act 2001. This insurance covers claims arising from financial services provided under its AFSL.",
  },
  {
    heading: "Complaints",
    body: "If you have a complaint about our services, please contact us at info@peakassetmanagement.com.au or in writing to Level 35, 477 Collins Street, Melbourne VIC 3000. If we cannot resolve your complaint within 30 days, you may escalate to the Australian Financial Complaints Authority (AFCA) at afca.org.au or 1800 931 678.",
  },
];

export default function FSGPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Legal" heading="Financial Services Guide" />

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <p className="text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">FSG</p>
                  <p className="text-sm text-peak-grey/45 leading-relaxed mb-5">
                    Issued by Peak Asset Management Pty Ltd (CAR 001316978) as authorised representative of LeMessurier Securities Pty Ltd (AFSL 296877).
                  </p>
                  <div className="rounded-lg p-4" style={{ background: "rgba(0,144,156,0.05)", border: "1px solid rgba(0,144,156,0.12)" }}>
                    <p className="text-[10px] font-semibold text-peak-teal/50 uppercase tracking-wider mb-2">Licensee</p>
                    <p className="text-xs text-peak-grey/50 leading-relaxed">LeMessurier Securities Pty Ltd<br />AFSL 296877</p>
                  </div>
                </div>
              </Reveal>

              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                {sections.map((s, i) => (
                  <Reveal key={s.heading} delay={i * 0.07}>
                    <div className="py-8">
                      <h2 className="text-base font-semibold text-peak-white tracking-tight mb-3">{s.heading}</h2>
                      <p className="text-sm text-peak-grey/55 leading-relaxed max-w-[64ch]">{s.body}</p>
                    </div>
                  </Reveal>
                ))}
                <Reveal delay={0.42}>
                  <div className="py-8">
                    <p className="text-xs text-peak-grey/25 leading-relaxed">
                      This FSG is a placeholder pending LeMessurier Securities&apos; review and approval. Final wording subject to change prior to site launch.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
