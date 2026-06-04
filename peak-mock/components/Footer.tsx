import Link from "next/link";

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const footerNav = {
  Company: [
    { href: "/about",        label: "About" },
    { href: "/transactions", label: "Transactions" },
    { href: "/research",     label: "Research" },
    { href: "/news",         label: "News & Media" },
    { href: "/contact",      label: "Contact" },
  ],
  Services: [
    { href: "/services/equity-capital-markets", label: "Equity Capital Markets" },
    { href: "/services/corporate-advisory",     label: "Corporate Advisory" },
    { href: "/research",                         label: "Research" },
  ],
};

export default function Footer() {
  return (
    <footer className="mt-auto" style={{ background: "#090b0a" }}>
      {/* Top teal accent line */}
      <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(0,144,156,0.4), transparent)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">

        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 mb-14">

          {/* Brand col */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-peak-white font-bold text-lg tracking-tight">
                Peak<span className="text-peak-teal">.</span>
              </span>
            </Link>
            <p className="text-sm text-peak-grey/50 leading-relaxed mb-5 max-w-[30ch]">
              Boutique investment management and corporate advisory. We co-invest alongside you.
            </p>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Peak Asset Management on LinkedIn"
              className="inline-flex items-center gap-2 text-xs text-peak-grey/35 hover:text-peak-teal transition-colors"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>

          {/* Nav cols */}
          {Object.entries(footerNav).map(([group, links]) => (
            <div key={group}>
              <p className="text-[10px] font-semibold text-peak-grey/30 uppercase tracking-[0.2em] mb-5">
                {group}
              </p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-peak-grey/55 hover:text-peak-teal transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact col */}
          <div>
            <p className="text-[10px] font-semibold text-peak-grey/30 uppercase tracking-[0.2em] mb-5">
              Contact
            </p>
            <address className="not-italic space-y-3">
              <p className="text-sm text-peak-grey/55 leading-relaxed">
                Level 35, 477 Collins Street<br />Melbourne VIC 3000
              </p>
              <p>
                <a href="tel:1300304460" className="text-sm text-peak-grey/55 hover:text-peak-teal transition-colors">
                  1300 304 460
                </a>
              </p>
              <p>
                <a href="mailto:info@peakassetmanagement.com.au" className="text-xs text-peak-grey/40 hover:text-peak-teal transition-colors break-all">
                  info@peakassetmanagement.com.au
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} className="pt-8 space-y-4">

          {/* Legal links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { href: "/disclaimer", label: "Disclaimer" },
              { href: "/privacy",    label: "Privacy Policy" },
              { href: "/fsg",        label: "Financial Services Guide" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-xs text-peak-grey/35 hover:text-peak-teal transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Compliance block */}
          <p className="text-xs text-peak-grey/30 leading-relaxed max-w-3xl">
            Peak Asset Management Pty Ltd is a Corporate Authorised Representative (No.&nbsp;001316978) of LeMessurier Securities Pty Ltd (AFSL&nbsp;296877). Information on this website is general advice only and does not consider your objectives, financial situation or needs. Before acting, consider whether it is appropriate for you and obtain the relevant disclosure documents. Past performance is not indicative of future performance.
          </p>

          <p className="text-xs text-peak-grey/20">© 2026 Peak Asset Management Pty Ltd.</p>
        </div>
      </div>
    </footer>
  );
}
