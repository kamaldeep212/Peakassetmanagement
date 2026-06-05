import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const sections = [
  {
    heading: "Authorised representative",
    body: "Peak Asset Management Pty Ltd is a Corporate Authorised Representative (No. 001316978) of LeMessurier Securities Pty Ltd (AFSL 296877).",
  },
  {
    heading: "General advice only",
    body: "Information on this website is general advice only and does not consider your objectives, financial situation or needs. Before acting on any information, you should consider whether it is appropriate for you and obtain the relevant disclosure documents, including the Financial Services Guide (FSG) and Product Disclosure Statement (PDS) where applicable.",
  },
  {
    heading: "Past performance",
    body: "Past performance is not indicative of future performance. Any reference to past performance is for illustrative purposes only and should not be relied upon as a guide to future performance.",
  },
  {
    heading: "No personal advice",
    body: "The information on this website has been prepared without taking into account any particular person's investment objectives, financial situation or needs. Before making an investment decision, you should read the relevant disclosure documents and, if necessary, seek independent financial, legal and tax advice.",
  },
  {
    heading: "Conflicts of interest",
    body: "Peak Asset Management Pty Ltd and its related entities, employees and agents may hold interests in securities mentioned on this website and may receive fees for acting in various capacities in relation to those securities. Investors should be aware of this potential conflict of interest.",
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Legal" heading="Disclaimer" />

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <p className="text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Important notice</p>
                  <p className="text-sm text-peak-grey/45 leading-relaxed">
                    This disclaimer applies to all pages of this website. All copy is subject to LeMessurier Securities&apos; review.
                  </p>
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
                <Reveal delay={0.35}>
                  <div className="py-8">
                    <p className="text-xs text-peak-grey/25 leading-relaxed">
                      This disclaimer is pending final review by LeMessurier Securities Pty Ltd. Wording subject to change prior to site launch.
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
