import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const sections = [
  {
    heading: "Collection of information",
    body: "We collect personal information you provide when completing forms on this website, including your name, email address, phone number and investment preferences. We may also collect information about how you use our website through standard server logs.",
  },
  {
    heading: "How we use your information",
    body: "We use your information to respond to enquiries, provide you with investment opportunities, send market updates and communications, and comply with our legal obligations under the Corporations Act 2001 and ASIC regulations.",
  },
  {
    heading: "Disclosure of information",
    body: "We may disclose your information to our licensee LeMessurier Securities Pty Ltd (AFSL 296877), our CRM provider Ontraport, and as required by law. We do not sell your personal information to third parties.",
  },
  {
    heading: "Security",
    body: "We take reasonable steps to protect your personal information from unauthorised access, modification or disclosure. However, no data transmission over the internet is guaranteed to be completely secure.",
  },
  {
    heading: "Your rights",
    body: "You may request access to or correction of your personal information by contacting us at info@peakassetmanagement.com.au. You may also opt out of marketing communications at any time by using the unsubscribe link in any email or contacting us directly.",
  },
  {
    heading: "Contact",
    body: "For privacy enquiries, contact Peak Asset Management at info@peakassetmanagement.com.au or Level 35, 477 Collins Street, Melbourne VIC 3000.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Legal" heading="Privacy Policy" />

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <p className="text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-4">Privacy Act 1988 (Cth)</p>
                  <p className="text-sm text-peak-grey/45 leading-relaxed">
                    Peak Asset Management Pty Ltd is committed to protecting your privacy in accordance with the Australian Privacy Principles.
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
                <Reveal delay={0.4}>
                  <div className="py-8">
                    <p className="text-xs text-peak-grey/25 leading-relaxed">
                      This Privacy Policy is a placeholder pending Peak&apos;s legal review. Final wording subject to change prior to site launch.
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
