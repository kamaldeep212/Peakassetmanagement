import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";

const contactDetails = [
  {
    label: "Office",
    content: "Level 35, 477 Collins Street\nMelbourne VIC 3000",
    href: undefined,
  },
  {
    label: "Phone",
    content: "1300 304 460",
    href: "tel:1300304460",
  },
  {
    label: "Email",
    content: "info@peakassetmanagement.com.au",
    href: "mailto:info@peakassetmanagement.com.au",
  },
];

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          heading="Let's talk."
          sub="Whether you're raising capital, looking to invest, or want to learn more about Peak — we'd like to hear from you."
        />

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 items-start">

              {/* Left: contact info + map */}
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-8">Find us</span>

                  <div className="divide-y mb-8" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    {contactDetails.map((d) => (
                      <div key={d.label} className="py-5">
                        <p className="text-[10px] font-semibold text-peak-grey/30 uppercase tracking-[0.18em] mb-2">{d.label}</p>
                        {d.href ? (
                          <a href={d.href} className="text-sm text-peak-grey/70 hover:text-peak-teal transition-colors leading-relaxed block">
                            {d.content}
                          </a>
                        ) : (
                          <p className="text-sm text-peak-grey/70 leading-relaxed whitespace-pre-line">{d.content}</p>
                        )}
                      </div>
                    ))}
                    <div className="py-5">
                      <p className="text-[10px] font-semibold text-peak-grey/30 uppercase tracking-[0.18em] mb-2">Social</p>
                      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-peak-grey/50 hover:text-peak-teal transition-colors">
                        <LinkedInIcon />
                        LinkedIn
                      </a>
                    </div>
                  </div>

                  {/* Map placeholder */}
                  <div className="w-full aspect-5/3 rounded-xl flex items-center justify-center relative overflow-hidden"
                    style={{ background: "rgba(13,15,14,0.8)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="absolute inset-0 opacity-5"
                      style={{ backgroundImage: "radial-gradient(circle, rgba(0,144,156,1) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                    <div className="relative z-10 text-center">
                      <svg className="w-7 h-7 text-peak-teal/30 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                      <p className="text-xs text-peak-grey/25">477 Collins St, Melbourne</p>
                      <p className="text-[10px] text-peak-grey/15 mt-0.5">Google Maps embed</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Right: form */}
              <Reveal delay={0.1}>
                <span className="block text-[11px] font-semibold text-peak-teal/60 uppercase tracking-[0.2em] mb-8">Send a message</span>
                <div className="rounded-xl p-8"
                  style={{ background: "rgba(13,15,14,0.8)", border: "1px solid rgba(255,255,255,0.07)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}>
                  <LeadForm variant="contact" />
                </div>
                <p className="mt-5 text-xs text-peak-grey/30 leading-relaxed">
                  We respond to all enquiries within one business day. For urgent matters, call{" "}
                  <a href="tel:1300304460" className="text-peak-grey/50 hover:text-peak-teal transition-colors">1300 304 460</a>.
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
