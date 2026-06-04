# Peak Asset Management — Website Redesign Brief

**Version:** 2.1 (Decisions locked) · **Prepared by:** Growth Funnels · **Domain:** www.peakassetmanagement.com.au
**Build:** WordPress + Elementor · **CRM:** Ontraport · **Status:** For developer hand-off

> **How to read this brief.** It is directional, not prescriptive. It tells the developer *what* each page must achieve and *why*, plus the brand, compliance and functional rules that apply across the build. Layout and component choices inside Elementor are the developer's call, provided they satisfy the intent, brand and compliance sections below.

---

## 1. Project Overview

Redesign and rebuild Peak's website as a credibility and deal-flow asset — the place a fund manager, company director or sophisticated investor lands to validate that Peak is a serious, institutional-grade operator before a conversation starts.

**The site has three jobs:**
1. **Build authority** — present Peak as a boutique firm with an institutional track record ($1B+ raised, 18 IPOs, 36,000+ investor community).
2. **Generate qualified leads** — capture investors (Invest With Us) and surface Peak to prospective corporate clients, positioning Peak for better deals.
3. **House Peak's IP** — research/desk notes, transaction history and media, as an ongoing validation and engagement tool.

**Build standards (non-negotiable):**
- Fully mobile-responsive (designed mobile-first; the investor audience reads on phones).
- SEO-optimised at the architecture level (see §8) — the current site is effectively invisible to search.
- Fast: target Lighthouse performance ≥ 90 on mobile; lazy-load media; optimise the hero video.
- Accessible: WCAG 2.1 AA as a baseline (contrast, alt text, keyboard nav).
- **Scroll animations** — subtle on-scroll reveals throughout (Elementor Motion Effects / entrance animations): section fade/slide-ins, animated count-up on the trust-strip stats, and staggered reveals on transaction/research/team cards. Keep them tasteful and quick (institutional, not flashy); respect `prefers-reduced-motion` and never let animation delay content or hurt the Lighthouse score.

**Success measures to design toward:** investor enquiry form submissions, research downloads (gated), brochure downloads, time-on-site for Transactions/Research, and inbound corporate enquiries.

---

## 2. Audience & Positioning

Peak speaks to **two sides of the same deal** — the site must serve both without diluting either.

| Audience | Who they are | What they need from the site | Primary action |
|---|---|---|---|
| **Sophisticated / wholesale investors** | HNW, family office, angel, institutional. Comfortable with small/mid-cap ASX risk across mining, tech, biotech. Familiar with placements, IPOs, options. | Proof of track record, access to research, confidence Peak co-invests. | Register interest (Invest With Us) + download research |
| **Corporate clients (issuers)** | Directors/founders of emerging listed & pre-IPO companies needing capital and advisory. | Evidence Peak can raise, list and support post-listing; sector credibility. | Enquire about capital raising / advisory |

**Core positioning line (from the brochure, carry it through the site):**
> *We co-invest alongside you. We only recommend opportunities we invest in ourselves.*

This is Peak's single biggest differentiator — alignment of interest. It should anchor the hero and recur as a theme, not a one-off.

---

## 3. Brand Guidelines (extracted from the December 2025 corporate brochure)

> Brand is drawn from two confirmed sources: the **December 2025 corporate brochure** (the digital accent system, type and imagery) and the **supplied logo file** (`Logo-Peak4.png` — confirms the mark and the emerald-green `#108048`). Teal accent values are from the brochure and are accurate working specs. Outstanding: a transparent-background PNG and vector SVG of the logo (see §3.1).

### 3.1 Logo
- **Mark:** outlined triangular "peak" with an **emerald-green edge** overlapping a white triangle — a mountain/summit motif.
- **Wordmark:** `PEAK` in bold, wide-tracked uppercase, with a thin rule underneath and `ASSET MANAGEMENT` set smaller beneath it (white).
- **Supplied file:** `Logo-Peak4.png` (312×113, RGB) — **solid black background, no transparency.** It drops straight onto the dark theme, but **request a transparent-background PNG and a vector SVG** from Peak for flexible placement (light sections, favicons, social).
- Use the **white/reversed** logo on the dark theme (primary). Keep generous clear space. Never place on busy imagery without a dark overlay.

### 3.2 Colour palette

| Role | Hex | Usage |
|---|---|---|
| **Near-Black (base)** | `#0C0E0D` | Primary site background. Dark theme is the brand. |
| **Logo Green (emerald)** | `#108048` | The logo mark's edge colour (from the supplied logo file). Reserve for the logo / brand mark. |
| **Deep Teal (primary accent)** | `#00909C` | Headings, key stats, links, primary accent. The signature collateral colour (used on "$1.0B+", "ABOUT PEAK"). |
| **Electric Teal (highlight)** | `#54D8E4` | Hovers, active states, highlights, callout headings. |
| **Muted Gold (secondary accent)** | `#D8B478` | Sparing secondary accent / supporting subheads. Use rarely, for contrast. |
| **White** | `#FFFFFF` | Headlines and high-contrast text on dark. |
| **Light Grey (body on dark)** | `#D7DAD9` | Body copy on the dark background. |
| **Process Blue (gradient end)** | `#1E6FB0` | For numbered/step diagrams that run teal → blue (as in the brochure's ATM diagram). |

> **Green vs teal — confirmed.** The **logo mark is emerald green (`#108048`)**, but the site uses **teal (`#00909C`/`#54D8E4`) as the UI accent system** (headings, stats, buttons, links). **Green is reserved for the logo only.** This keeps the site aligned with the December 2025 brochure.

Flat colours only — **no gradients except** the deliberate teal→blue used in process/step graphics. Charts: deep teal primary series, electric teal secondary, gold tertiary.

### 3.3 Typography
- **Typeface:** **Montserrat** throughout (the brochure is built in it). Bold for headings/stats, Regular for body, Light for large display intros. Load via Google Fonts; set Montserrat as the Elementor global font.
- **Hierarchy:** big, confident bold headlines; generous line spacing; large numeric stats as a feature (the brochure leans hard on oversized figures — keep that).
- **Fallback stack:** `Montserrat, "Helvetica Neue", Arial, sans-serif`.

### 3.4 Imagery & visual language
- **Summit / mountain / aspiration** photography and **modern city/skyline** imagery, treated dark and desaturated with the teal accent over the top (matches the brochure).
- Geometric triangular accents (echoing the logo) as section dividers/overlays.
- **No generic stock-photo clichés** (handshakes, suited people pointing at charts). Prefer abstract, architectural, or data-led visuals.

### 3.5 Tone of voice
- Confident, institutional, understated. Let the numbers carry the weight.
- Australian English ("specialise", "optimise", "capitalisation").
- Precise and compliant — this is a financial services firm (see §4). Avoid hype; "co-invest alongside you" not "guaranteed returns".

---

## 4. Compliance & Legal Layer — READ FIRST (applies sitewide)

**Peak Asset Management Pty Ltd is a Corporate Authorised Representative (CAR 001316978) of LeMessurier Securities Pty Ltd (AFSL #296877).** This is a regulated financial services website. The build must satisfy these before it goes live — sign-off from Peak's compliance/LeMessurier is required.

- **General advice warning + AFSL/CAR line** in the footer on every page. Use this wording (subject to LeMessurier's copy review): *"Peak Asset Management Pty Ltd is a Corporate Authorised Representative (No. 001316978) of LeMessurier Securities Pty Ltd (AFSL 296877). Information on this site is general advice only and does not consider your objectives, financial situation or needs."*
- **Research access — gated, open to all investor types.** Research downloads sit behind a **lead-capture form** (name/email + investor type), not a wholesale-only barrier. A **general advice warning** appears at the point of download. Investor type is captured for Ontraport segmentation, not to restrict access. *(Build this as specified; the warning copy is subject to LeMessurier's legal review but does not change the build.)*
- **Past-performance / track record.** The Transactions page presents entry prices and raises. Each must carry a clear **"past performance is not indicative of future performance"** disclaimer, and figures must be factual and verifiable (no implied returns/recommendations).
- **FSG, Disclaimer and Privacy Statement** must be linked in the footer and accessible from forms. Peak's existing PDFs are the source:
  - Disclaimer: keep current PDF/page.
  - Privacy Statement: keep current PDF.
  - FSG: referenced in the brochure — link it.
- **Cookie consent / privacy:** privacy-first cookie banner; analytics only fire after consent.

> Action: route the final copy and gating logic past LeMessurier/Peak compliance before launch. Flag any deal-specific content for review.

---

## 5. Information Architecture & Navigation

### 5.1 Primary navigation
`LOGO  |  Services ▾ (Equity Capital Markets · Corporate Advisory · Research)  |  Transactions  |  News & Media  |  About  |  [Invest With Us — primary CTA button]  |  [Download Brochure — secondary CTA]`

- **Services dropdown** holds the three dedicated service pages (decision: dedicated page per service). The **Research** service page *is* the gated research hub — same page, not a duplicate.
- **About** is a confirmed page (firm + team + co-invest philosophy) — carries authority and SEO weight; the team's Macquarie/UBS pedigree is a genuine selling point.
- **Contact** is a confirmed standalone page (separate from Invest With Us); reachable from the footer and the closing CTA.
- **Invest With Us** is the persistent primary CTA (contrasting teal button) across all pages and the sticky mobile nav.
- Sticky header on scroll; condensed logo + hamburger on mobile.

### 5.2 Sitemap

| # | Page | URL | Purpose |
|---|---|---|---|
| 1 | Homepage | `/` | Authority + routing to all key actions |
| 2 | Equity Capital Markets | `/services/equity-capital-markets` | Service page — placements, IPOs, convertible notes |
| 3 | Corporate Advisory | `/services/corporate-advisory` | Service page — M&A, JV, restructuring, strategy |
| 4 | Research | `/research` | Service page **+** gated research library (lead capture) |
| 5 | Transactions | `/transactions` | Track-record proof, filterable |
| 6 | Invest With Us | `/invest` | Investor lead-capture / qualification |
| 7 | News & Media | `/news` | Content hub (video + articles) |
| 8 | About | `/about` | Firm story, co-invest philosophy, team |
| 9 | Contact | `/contact` | Office, phone, team emails + enquiry form |
| — | Disclaimer | `/disclaimer` | Legal (keep current) |
| — | Privacy Policy | `/privacy` | Legal (keep current) |
| — | FSG | `/fsg` | Legal (link) |

### 5.3 Redirects & build environment
Build on a **staging environment on the current host** (hosting is staying put), then push live. Map old URLs to new equivalents with 301 redirects; preserve the brochure PDF URL (it's referenced externally). Submit a new XML sitemap to Search Console at launch.

---

## 6. Page-by-Page Breakdown

### PAGE 1 — Homepage
**Goal:** in one scroll, prove Peak is institutional-grade and route each visitor to their next action. **Format reference: gbacapital.com.au** (close to the target structure).

1. **Hero** — full-width, **background video** (built with a placeholder until the produced asset is supplied; dark overlay for legibility).
   - **Headline:** "We co-invest alongside you."
   - **Sub-headline:** "Boutique investment management and corporate advisory. We only recommend the deals we invest in ourselves."
   - **CTAs:** **Invest With Us** (primary) · **Download Brochure** (secondary).
2. **Trust strip** — oversized stats band (the brochure's signature device), with **animated count-up** on scroll:
   `$1B+ capital raised` · `300+ transactions` · `1,250+ active trading accounts` · `$100M+ funds on HIN` · `36,000+ investor reach`
3. **Enabling Corporate Growth** — three pillars: **We co-invest** · **Deep sector expertise** · **Beyond capital** (conferences, IR, aftermarket support).
4. **Two paths band** — a clear audience fork: **"Raising capital?"** → Corporate services (ECM / Advisory) · **"Looking to invest?"** → Invest With Us. (This dual-sided split is how Peak tells its story in the brochure and current site.)
5. **Services** — three cards, each linking to its **dedicated page**: **Equity Capital Markets** (placements, IPOs, convertible notes), **Corporate Advisory** (M&A, JV, restructuring, strategy), **Research** (desk notes & company research → the research hub).
6. **Featured transactions** — 6 deal cards (logo, company, ASX ticker, sector, Peak's role, raise, date) → **View all transactions**.
7. **Latest research** — 3 research cards (type label, company + ticker, one-line summary, date) → **View all research**.
8. **Meet the team** — photo + title + LinkedIn for each principal (see team list below).
9. **Testimonials** — rotating quotes (Bridget Loudon/Expert360, Andrew Vigar/Terra Uranium, Peter Espig/Sweet Earth from the brochure).
10. **Closing CTA band** — "Let's talk" → **Invest With Us** (primary button) + **Contact** (secondary link).
11. **Footer** — see §7.

**Team (titles confirmed):** Niv Dagan (Founder & Executive Director) · Ali Ukani (Partner) · Louis Varrasso (Director) · Liam Ribush (Investment Analyst). Photo + title + LinkedIn for each.

---

### PAGE 2 — Transactions
**Goal:** the proof page. Make Peak's track record scannable and filterable. **Reference: alpinecapital.au/transactions and the GBA transactions cards.**

- **Card/grid layout**, each transaction showing: **company logo · company name · ASX ticker · sector · Peak's role · amount raised · date**.
- **Peak's role** taxonomy: Lead Manager · Joint Lead Manager · Cornerstone Investor · Corporate Advisor · Research Coverage.
- **Filtering** by **sector** (Resources & Mining, Technology, Biotech & Life Sciences, Energy, Venture/Pre-IPO, M&A), **role**, and **year**.
- **Past-performance disclaimer** visible on the page (§4).
- **Starter dataset:** the brochure already contains ~50+ named transactions with sectors and raise detail across Venture/Pre-IPO, Biotech, Technology, Resources & Mining (3 pages), Energy and M&A — usable as the initial data load. **Liam to supply** the structured spreadsheet (logos, tickers, dates) to finalise.

---

### PAGE 3 (and Research service page) — Research
**Goal:** showcase Peak's analysis *and* capture/qualify readers. This is the gated lead-gen page and doubles as the "Research" service page. **Reference: eveq.com/research (gated model); GBA research cards for layout.**

- **Library of research/desk notes**, each as a card: company + ASX ticker, research type, short summary, date, thumbnail.
- **Research type labels** (borrow GBA's clarity): *Company Snapshot · Initiation/Research Note · Commissioned Note · Desk Note*.
- **Filtering** by sector/category: **Mining · Technology · Defence · Biotech** (align with transaction sectors).
- **Gated PDF download — open to all investor types, gated for lead capture** (§4):
  - Form fields: **Name · Email · Investor type** (Retail / Wholesale / Institutional / Corporate). Investor type is captured for Ontraport segmentation, not to block access.
  - **General advice warning** shown at the download point.
  - On submit: deliver the PDF + push the lead to **Ontraport** (§9), tagged by source + investor type.
- Ties directly to Peak's in-house research capability (the LKY sample report referenced in the brochure).
- **Build instruction:** show the standard general-advice warning (§4 wording) at the download point. (Copy is subject to LeMessurier's legal review, but the developer builds it exactly as specified — no decision required.)

---

### PAGE 4 — Invest With Us
**Goal:** primary investor conversion + qualification. **Reference: alpinecapital.au/become-an-investor.**

- **Lead with the value of joining Peak's community** (mined from the current investor pages): access to hand-selected **special corporate opportunities** offered only when Peak personally invests; co-investment alignment ("we do the heavy lifting and invest right alongside you"); and the ongoing investor experience — daily market commentary, research, education seminars, conferences and webinars.
- **Lead-capture form** (standard WordPress/Elementor form): **Name · Email · Phone · Investor type · Sectors of interest · Typical ticket size** (dropdown ranges).
- Set expectations on what happens next (a member of the team will be in touch) and link FSG/Privacy.
- Submissions route to **Ontraport** + team notification email (§9).

---

### PAGE 5 — News & Media
**Goal:** content hub for ongoing engagement and SEO. **Reference: mstfinancial.com.au/news.**

- **Mixed content feed**, filterable by type:
  - **Video** — embedded from YouTube (upload to YouTube first, embed on site): CEO interviews, conference presentations, webinars, Peak events.
  - **Articles/text** — morning/arvo market wraps, research updates, transaction announcements, media appearances, and investor education / community content (Peak already produces seminars, webinars and conferences — surface them here).
- Each item: title, type tag, date, thumbnail, excerpt → detail/post.
- Built so Peak can self-publish in WordPress (custom post type or categories). Keep the publishing flow simple — Peak's team must be able to add a YouTube link or article in minutes.

---

### PAGE — About
**Goal:** carry the firm's authority and the co-invest philosophy in depth.

- **Opening narrative (from current site, refreshed):** Peak is a boutique investment management and corporate advisory firm in Melbourne, founded 2013, giving private and institutional investors access to Australia's most attractive corporate opportunities — each one passing a strict investment process. The throughline to lead with: *"We only recommend opportunities our investment team personally invests in."*
- **Firm proof:** $1B+ raised, 18 IPOs, 300+ transactions, ASX **and Canadian (TSX.V / CSE)** listings, 36,000+ investor community.
- **The co-invest philosophy** and the 4–6 month due-diligence approach (brochure's "Our Investment Approach") — alignment of interest is the core differentiator.
- **North American angle:** Peak helps Australian companies expand their presence in North American markets (Niv's stated focus) — a genuine point of difference; weave it in.
- **Team bios** + LinkedIn. Niv's bio is strong source material: founded Peak (2013), previously headed HC Securities, grew Halifax Investment's capital markets division, and worked the wholesale desk at Macquarie Bank (institutional, intermediary and offshore clients). Pull the brochure bios for Ali, Louis and Liam.

---

### Service pages — Equity Capital Markets · Corporate Advisory
**Goal:** dedicated, SEO-weighted pages for the two non-Research services (decision: a page per service). Lead these with the corporate-side story from the current `/corporates/` page — it's the strongest existing content. **Anchor message:** *"We connect forward-thinking businesses with capital to help them grow."*

**Equity Capital Markets** (`/services/equity-capital-markets`)
- Frame around the two corporate journeys (lift directly from `/corporates/`):
  - **Unlisted / pre-IPO:** help entrepreneurs raise growth capital; pre-IPO financing via Peak's global investor network; a smooth transition to ASX listing with marketing, roadshows and corporate advice along the way.
  - **Listed (ASX):** connect listed companies with Peak's investor community for the next stage of growth; efficient, proven capital raising.
- Instruments: placements, IPOs, private raises, convertible notes; on-market/after-market support and investor communication.
- **Dual-listing differentiator:** equity financing across Pre-IPO, IPO and placement, with dual-listing on Australian and Canadian exchanges (ASX, TSX.V, CSE).
- Target search terms: "ASX capital raising", "placements", "IPO", "pre-IPO funding".

**Corporate Advisory** (`/services/corporate-advisory`)
- Lead message (from `/corporates/`): *"Corporates need more than just capital."*
- Services menu to present: capital raisings (public & private), wholesale & retail distribution, business strategy, corporate advice, investor relations, divestment & shareholder exits, key stakeholder communication, initiating company coverage, investor roadshows & presentations; plus M&A and JV facilitation and balance-sheet financing (brochure), and board/stakeholder appointment + after-market support.
- **Proof point:** the fuller Expert360 testimonial — Peak connected Expert360 with a global VC fund and contributed $1m+ of a $4.2m Series A round, understanding both the entrepreneur's and investors' perspectives.

Each page: clear value prop, what's involved, who it's for (issuers), proof points (relevant transactions/testimonials), and a CTA to Contact. Keep copy compliant (§4). The third service, **Research**, is the Research hub above — linked from the Services dropdown.

> **Audience fork — included.** The homepage carries a **"Two paths" band** (§ Homepage, item 4): "Raising capital?" → corporate services · "Looking to invest?" → Invest With Us. No separate `/corporates` page — the two service pages plus the homepage fork cover the corporate story.

---

### PAGE — Contact
**Goal:** general/corporate/media enquiries (separate from Invest With Us).

- Office: `Level 35, 477 Collins Street, Melbourne VIC 3000` · phone `1300 304 460` · team emails · LinkedIn.
- Simple enquiry form (standard WordPress/Elementor) → **Ontraport** + notification email.
- Google Map embed of the Collins Street office.

---

### Legal pages — Disclaimer · Privacy · FSG
Keep existing content/PDFs. Link in footer and from all forms. (§4.)

---

## 7. Global Components

- **Header:** sticky, dark, white logo, nav per §5.1, persistent **Invest With Us** button. Mobile: condensed logo + hamburger + sticky CTA.
- **Footer (every page):**
  - Logo + one-line positioning.
  - Quick links (all pages) + Services + Legal (Disclaimer/Privacy/FSG).
  - **Contact:** `Level 35, 477 Collins Street, Melbourne VIC 3000` · `1300 304 460` · team emails · LinkedIn.
  - **AFSL/CAR line + general advice warning** (§4).
- **CTAs:** teal primary buttons (`#00909C`/`#54D8E4` hover), black text or white per contrast; rounded corners; consistent labels ("Invest With Us", "Download Brochure", "Download Report").
- **Forms:** use the **standard WordPress / Elementor form** (no bespoke or premium form system needed). Consistent styling, inline validation, spam protection (honeypot/reCAPTCHA), success states; all submissions feed **Ontraport** (§9).
- **Brochure download:** **gated** — capture email (standard form) before serving the PDF; lead flows to Ontraport. Attach the current brochure PDF.
- **Scroll animations:** apply subtle on-scroll reveals site-wide via Elementor Motion Effects — fade/slide-ins on section entry, animated count-up on the trust-strip stats, and staggered reveals on transaction/research/team card grids. Tasteful and fast; honour `prefers-reduced-motion`; must not delay content or dent performance (§1).

---

## 8. SEO Requirements

- Clean URL structure per §5.2; one H1 per page; logical H2/H3.
- Unique title tags + meta descriptions per page; Open Graph + Twitter card images (see GBA's `og:image` poster approach).
- Schema: `Organization` / `FinancialService`, `BreadcrumbList`, `Article` (News), and ideally `Person` for team.
- Image alt text; descriptive file names; compressed/next-gen formats (WebP).
- XML sitemap + robots.txt; Google Search Console + Bing verified at launch.
- 301 redirects from all old URLs (§5.3).
- Target terms to brief copy around: "capital raising ASX", "corporate advisory Melbourne", "small cap placements/IPO", "ASX equity research", sector + "investor".

---

## 9. Integrations & Tracking

- **Forms → CRM (Ontraport):** all captures (Research, Invest, Contact, Brochure) route to **Ontraport**, Peak's CRM. Use the **standard WordPress/Elementor form** connected to Ontraport via webhook/API (or Ontraport's WordPress/PilotPress integration) — directional; the developer picks the cleanest method. Tag each lead by **source page** and **investor type** for segmentation, and trigger Ontraport sequences (e.g. investor onboarding, research follow-up).
- **Email notifications** to the team on each enquiry; autoresponder delivering gated PDFs.
- **Analytics:** GA4 + consent-gated tag manager; track form submissions, downloads, video plays, brochure downloads as conversion events.
- **Video:** YouTube embeds (lazy-loaded). Hero background video self-hosted/compressed or via a performant embed — must not tank mobile load.

---

## 10. Content & Asset Checklist (who provides what)

| Asset | Source | Status |
|---|---|---|
| Logo files | Peak | PNG received; **need transparent PNG + SVG** |
| Brand colours / fonts | — | **§3 is the source of truth** (logo green `#108048`; teal per §3; Montserrat) |
| Hero background video | Peak / GF to produce | **To produce — build on placeholder** |
| Transaction dataset (logos, tickers, raises, roles, dates) | **Liam** | Brochure = starter; structured file needed |
| Research PDFs + metadata | Peak/Liam | Ongoing |
| Team headshots + LinkedIn URLs | Peak | Needed |
| Testimonials (have 3 in brochure) | Peak | Confirm consent to publish |
| Disclaimer / Privacy / FSG PDFs | Peak (existing) | Available |
| Corporate brochure PDF | Peak (existing) | Available |
| Ontraport access + field mapping/sequences | **Peak (owns integration)** | Peak to provide |

---

## 11. Confirmed Decisions & Required Inputs

### Decisions locked
1. **Transactions figure:** `300+` (all-time) in the trust strip.
2. **Team titles:** Niv Dagan — Founder & Executive Director · Ali Ukani — Partner · Louis Varrasso — Director · Liam Ribush — Investment Analyst.
3. **Hero:** background video (placeholder until supplied). Headline "We co-invest alongside you."; sub-headline as specified.
4. **Brochure download:** gated (capture email → Ontraport).
5. **Services:** dedicated page per service (ECM, Corporate Advisory, Research); Research page = the gated research hub.
6. **Sub-brands:** Peak Ethical and Olderfleet Capital are **not** featured.
7. **Research access:** open to all investor types, gated by form for lead capture, with a general-advice warning. Form fields: Name, Email, Investor type.
8. **CRM:** Ontraport, owned by Peak's team. Forms = standard WordPress/Elementor.
9. **Hosting:** stay on the current host; build on staging, then push live with 301 redirects.
10. **Contact & Invest:** separate pages.
11. **Accent colour:** teal (`#00909C`/`#54D8E4`) is the UI accent; emerald green (`#108048`) is reserved for the logo only.
12. **Audience fork:** included as a homepage "Two paths" band; no separate `/corporates` page.
13. **Scroll animations:** included site-wide (Elementor Motion Effects) per §1/§7.
14. **Contact page:** includes a Google Map embed of the Collins Street office.

### Inputs Peak must supply (not developer decisions)
The developer builds the full site now, using **tasteful placeholders** for any asset below until finals arrive. None of these are choices left to the developer.
- **Logo:** transparent-background PNG + vector SVG (the supplied `Logo-Peak4.png` is used in the interim).
- **Hero video** asset (placeholder hero until supplied).
- **Transaction dataset** from Liam (logos, tickers, dates, roles) — brochure deals are the starter set.
- **Team headshots + LinkedIn URLs**, and **testimonial consent** to publish.
- **Ontraport** account access + field mapping/sequences (Peak owns the integration).
- **Compliance sign-off** from LeMessurier on the footer/disclaimer/research copy. The developer builds every page and warning as specified in §4; legal review affects wording only, not the build.
- **Content** is drawn from the current `/corporates/`, `/about/`, `/private-clients/` pages and the Dec 2025 brochure (see Appendix). Peak to verify figures and the Expert360 Series A detail before go-live.

---

## Appendix — Content mined from the current site (reference for copy)

- **Corporate positioning:** *"At Peak we connect forward-thinking businesses with capital to help you grow."* Split into **Unlisted/pre-IPO** (raise growth capital, pre-IPO financing via global network, smooth ASX transition with marketing/roadshows/advice) and **Listed** (connect with investor community for growth capital; efficient raising).
- **Corporate advisory menu:** capital raisings (public & private), wholesale & retail distribution, business strategy, corporate advice, investor relations, divestment & shareholder exits, key stakeholder communication, initiating company coverage, investor roadshows & presentations.
- **Differentiators:** dual-listing across ASX / TSX.V / CSE; North American market expansion for ASX companies; co-invest alignment ("only deals we personally invest in").
- **Investor experience:** special corporate opportunities offered only when Peak co-invests; daily market commentary, research, education seminars, conferences, webinars; active portfolio approach.
- **Expert360 testimonial (fuller):** Peak connected Expert360 with a global VC fund and contributed $1m+ of a $4.2m Series A round.

---

*Prepared by Growth Funnels for Peak Asset Management. Brand and content extracted from the Peak Corporate Brochure (December 2025). All financial figures and claims to be verified by Peak and reviewed by LeMessurier Securities prior to launch.*