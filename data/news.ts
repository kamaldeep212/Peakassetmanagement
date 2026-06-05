export type NewsType = "Video" | "Article";

export interface NewsItem {
  id: number;
  type: NewsType;
  title: string;
  date: string;
  excerpt: string;
  youtubeId?: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    type: "Video",
    title: "Niv Dagan on the uranium thematic — CEO interview",
    date: "May 2024",
    excerpt: "Peak's Niv Dagan discusses the long-term uranium supply/demand dynamic and Peak's positioning in the sector.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 2,
    type: "Article",
    title: "Morning market wrap — ASX opens flat amid mixed signals",
    date: "May 2024",
    excerpt: "A quiet open on the ASX this morning as markets digest overnight US data. Resources broadly steady; tech mixed.",
  },
  {
    id: 3,
    type: "Video",
    title: "Defence sector deep-dive — investor webinar",
    date: "Apr 2024",
    excerpt: "Peak's investment team presents their thesis on ASX-listed defence names and the global spending tailwind.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 4,
    type: "Article",
    title: "Terra Uranium (T92) — capital raising announcement",
    date: "Mar 2024",
    excerpt: "Peak acted as Lead Manager on T92's successful $6M placement, with strong institutional and retail demand.",
  },
  {
    id: 5,
    type: "Article",
    title: "Afternoon wrap — resources rally on commodity price moves",
    date: "Mar 2024",
    excerpt: "Copper and uranium led a broad commodities rally, with ASX resources names outperforming the broader index.",
  },
  {
    id: 6,
    type: "Video",
    title: "Peak at Mines & Money Sydney 2024",
    date: "Feb 2024",
    excerpt: "Highlights from Peak's presentations and meetings at one of Australia's premier mining investor conferences.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 7,
    type: "Article",
    title: "Investor education — how to evaluate an ASX placement",
    date: "Jan 2024",
    excerpt: "A practical guide for sophisticated investors assessing the merits of equity placements in small-cap ASX companies.",
  },
  {
    id: 8,
    type: "Article",
    title: "Media appearance — Niv Dagan on Sky News Business",
    date: "Dec 2023",
    excerpt: "Peak's Niv Dagan joins Sky News Business to discuss Australian small-cap opportunities and market outlook for 2024.",
  },
];
