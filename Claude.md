# CLAUDE.md — Peak Asset Management (Next.js Mock-up)

Project memory for Claude Code. This is a **visual mock-up / prototype** of Peak's new website,
built in **Next.js**, to validate design, structure and copy and to show the client.

> **Scope:** this is a front-end mock-up only. The **production** site is WordPress + Elementor —
> see `docs/Peak_Website_Brief.md`. Don't build production infrastructure here. Keep it simple.
> Exact page copy and section order: `docs/Peak_Page_Content.md` — build from it, don't invent copy.

---

## Goal

A clickable, brand-accurate prototype of every page. Real copy, real structure, mock data.
It should look and feel like the finished site — not be wired to any backend.

## In scope
- All pages as routes, with the exact sections and copy from `docs/Peak_Page_Content.md`.
- Brand-accurate styling (dark theme, teal accents, Montserrat).
- Client-side interactivity that's part of the *design*: nav, transaction/research **filtering**,
  scroll animations, animated count-up, testimonial rotation.
- Forms render and show a success state — **UI only**.

## Out of scope (keep it simple — do NOT build these)
- No CMS, no database, no backend/API routes.
- No Ontraport / CRM, no real form submission, no email.
- No auth and no real gating logic — "download" opens a lead-capture modal, then shows a stubbed
  success message and reveals a placeholder link.
- No SEO infrastructure beyond basic per-page `metadata`.
- No analytics, no cookie banner logic (a static bar is fine if it helps the look).

---

## Tech stack

- **Next.js** (App Router) + **TypeScript**.
- **Tailwind CSS** for styling (brand tokens in `tailwind.config`).
- **Montserrat** via `next/font/google`.
- **Framer Motion** for scroll reveals + count-up (the only animation dependency).
- **Mock data** in `/data/*.ts` (typed). No fetching.
- Images: use the supplied logo (`/public/logo-peak.png`). For photos, use dark brand-coloured
  placeholder blocks/gradients — **no stock-photo clichés**. Hero = dark gradient (video later).

Keep dependencies minimal. Don't add UI kits or state libraries; React state is enough.

---

## Brand tokens (use these exactly)

`tailwind.config.ts` → `theme.extend.colors`:
```ts
peak: {
  bg:        '#0C0E0D', // near-black base (dark theme)
  teal:      '#00909C', // PRIMARY UI accent
  tealBright:'#54D8E4', // highlights / hovers
  gold:      '#D8B478', // sparing secondary accent
  green:     '#108048', // LOGO ONLY — never a UI accent
  blue:      '#1E6FB0', // teal→blue step gradients only
  white:     '#FFFFFF',
  grey:      '#D7DAD9', // body text on dark
}
```
- Font family: Montserrat (headings bold, body regular). Set as the default sans.
- Dark theme everywhere. Flat colours; no gradients except deliberate teal→blue on step graphics.
- Buttons: teal fill, hover → tealBright, rounded (`rounded-lg`).

---

## Routes (App Router)

| Route | Page |
|---|---|
| `/` | Homepage |
| `/services/equity-capital-markets` | Equity Capital Markets |
| `/services/corporate-advisory` | Corporate Advisory |
| `/research` | Research (library + gated-download modal stub) |
| `/transactions` | Transactions (filterable) |
| `/invest` | Invest With Us (form UI) |
| `/news` | News & Media |
| `/about` | About |
| `/contact` | Contact (form UI + static map placeholder) |
| `/disclaimer`, `/privacy`, `/fsg` | Legal (placeholder copy) |

Build each `page.tsx` from the matching section in `docs/Peak_Page_Content.md`.

---

## Components (`/components`)

`Header` (sticky, Services dropdown, Invest CTA) · `Footer` (with the disclaimer block) ·
`Hero` · `TrustStrip` (count-up) · `Pillars` (Enabling Corporate Growth) · `TwoPaths` ·
`ServiceCard` · `TransactionCard` + `TransactionFilter` · `ResearchCard` + `ResearchFilter` +
`DownloadModal` (stub) · `TeamCard` · `Testimonials` (rotating) · `CTASection` · `LeadForm` (UI only) ·
`Reveal` (Framer Motion scroll-in wrapper).

## Mock data (`/data`)
```ts
// transactions.ts
export interface Transaction { company: string; ticker: string; sector: string;
  role: 'Lead Manager'|'Joint Lead Manager'|'Cornerstone Investor'|'Corporate Advisor'|'Research Coverage';
  amount: string; date: string; logo?: string; }
// research.ts
export interface Research { company: string; ticker: string;
  type: 'Company Snapshot'|'Initiation/Research Note'|'Commissioned Note'|'Desk Note';
  sector: 'Mining'|'Technology'|'Defence'|'Biotech'; summary: string; date: string; }
// team.ts
export interface Member { name: string; title: string; bio: string; linkedin?: string; }
// testimonials.ts
export interface Quote { quote: string; name: string; role: string; }
```
Seed transactions from the brochure deals (10–15 is enough for the mock). Team + testimonials from
`docs/Peak_Page_Content.md`. Mark testimonial quotes as placeholder pending Peak's approved wording.

---

## Interactivity decisions (locked — no ambiguity)

- **Filtering:** transactions filter by sector / role / year; research by sector. Client-side over the
  mock arrays. Instant, no page reload.
- **Forms:** validate inputs, then show an inline success state. They do **not** submit anywhere.
- **Research/brochure download:** button → `DownloadModal` (Name, Email, Investor type) → on submit show
  success + a placeholder "Download" link. Show the general-advice microcopy in the modal.
- **Animations:** `Reveal` wraps sections for fade/slide-in on scroll; trust-strip numbers count up.
  **Respect `prefers-reduced-motion`** — render final state with no motion when set.
- **Testimonials** auto-rotate with manual controls.

---

## Keep-it-real elements (static, part of the look)
- Footer carries the disclaimer block (verbatim copy in `docs/Peak_Page_Content.md`).
- Transactions page shows the past-performance disclaimer.
- Research modal shows the general-advice warning.
These are static text in the mock — no logic behind them.

---

## Commands
```bash
npx create-next-app@latest peak-mock --ts --tailwind --app --eslint
cd peak-mock
npm install framer-motion
npm run dev      # preview
npm run build    # check it compiles
```

## Don't
- Don't build a backend, API routes, database, or CRM wiring.
- Don't add auth or real gated downloads.
- Don't add dependencies beyond Next, Tailwind, Framer Motion.
- Don't invent copy — use `docs/Peak_Page_Content.md`.
- Don't use stock-photo clichés or off-brand colours.
- Don't over-engineer — this is a mock-up to look at, not the production build.

## Reference
- Exact page copy + section order: `docs/Peak_Page_Content.md`
- Full production spec (WordPress, for context only): `docs/Peak_Website_Brief.md`