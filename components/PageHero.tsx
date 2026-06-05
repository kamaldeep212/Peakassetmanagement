import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow?: string;
  heading: string;
  sub?: string;
  /** size prop kept for API compat — ignored; size is driven by heading length */
  size?: "lg" | "md";
}

export default function PageHero({ eyebrow, heading, sub }: PageHeroProps) {
  return (
    <section
      className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 overflow-hidden"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      {/* Faint radial */}
      <div
        className="absolute left-0 top-0 w-125 h-100 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 0% 0%, rgba(0,144,156,0.07) 0%, transparent 65%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <Reveal>
            <span className="block text-[11px] font-semibold text-peak-teal/70 uppercase tracking-[0.22em] mb-5">
              {eyebrow}
            </span>
          </Reveal>
        )}
        <Reveal delay={eyebrow ? 0.05 : 0}>
          <h1
            className="font-bold text-peak-white tracking-tighter leading-[0.92] max-w-3xl"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
          >
            {heading}
          </h1>
        </Reveal>
        {sub && (
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg text-peak-grey/60 leading-relaxed max-w-2xl">
              {sub}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
