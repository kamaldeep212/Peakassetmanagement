export type ResearchType =
  | "Company Snapshot"
  | "Initiation/Research Note"
  | "Commissioned Note"
  | "Desk Note";

export type ResearchSector = "Mining" | "Technology" | "Defence" | "Biotech";

export interface Research {
  id: number;
  company: string;
  ticker: string;
  domain: string;
  type: ResearchType;
  sector: ResearchSector;
  summary: string;
  date: string;
}

export const researchItems: Research[] = [
  {
    id: 1,
    company: "Terra Uranium",
    ticker: "T92",
    domain: "t92.com.au",
    type: "Initiation/Research Note",
    sector: "Mining",
    summary: "Compelling uranium exposure with near-term drilling catalysts and tier-1 jurisdiction assets.",
    date: "Apr 2024",
  },
  {
    id: 2,
    company: "Noviqtech",
    ticker: "NVQ",
    domain: "noviqtech.com",
    type: "Company Snapshot",
    sector: "Technology",
    summary: "AI-driven compliance platform targeting a $4B global addressable market.",
    date: "Dec 2023",
  },
  {
    id: 3,
    company: "DroneShield",
    ticker: "DRO",
    domain: "droneshield.com",
    type: "Commissioned Note",
    sector: "Defence",
    summary: "Leading counter-drone technology with accelerating government contracts globally.",
    date: "Sep 2023",
  },
  {
    id: 4,
    company: "Sweet Earth",
    ticker: "SWE",
    domain: "sweetearthfood.com.au",
    type: "Desk Note",
    sector: "Biotech",
    summary: "Plant-based health food innovator entering new distribution channels ahead of key catalysts.",
    date: "Jul 2023",
  },
  {
    id: 5,
    company: "Tasman Resources",
    ticker: "TAS",
    domain: "tasmanresources.com.au",
    type: "Initiation/Research Note",
    sector: "Mining",
    summary: "Rare earths explorer with strategic asset in the Eyre Peninsula — a critical minerals thematic.",
    date: "May 2023",
  },
  {
    id: 6,
    company: "Acusensus",
    ticker: "ACE",
    domain: "acusensus.com",
    type: "Company Snapshot",
    sector: "Technology",
    summary: "Road-safety SaaS expanding into the US market with proven technology and recurring revenue.",
    date: "Mar 2023",
  },
];
