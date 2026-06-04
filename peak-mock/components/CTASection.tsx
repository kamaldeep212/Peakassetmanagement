import Link from "next/link";
import Reveal from "./Reveal";

interface CTASectionProps {
  heading: string;
  body?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  heading, body,
  primaryLabel, primaryHref,
  secondaryLabel, secondaryHref,
}: CTASectionProps) {
  return (
    <section className="py-20 bg-[#0f1110]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-peak-white mb-4">{heading}</h2>
        </Reveal>
        {body && (
          <Reveal delay={0.08}>
            <p className="text-peak-grey/70 text-lg mb-8">{body}</p>
          </Reveal>
        )}
        <Reveal delay={0.14}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={primaryHref}
              className="px-6 py-3 bg-peak-teal text-white font-semibold rounded-lg hover:bg-peak-teal-bright transition-colors"
            >
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="px-6 py-3 border border-peak-teal/40 text-peak-teal font-semibold rounded-lg hover:border-peak-teal hover:bg-peak-teal/10 transition-colors"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
