export type Role =
  | "Lead Manager"
  | "Joint Lead Manager"
  | "Cornerstone Investor"
  | "Corporate Advisor"
  | "Research Coverage";

export type Sector = "Mining" | "Technology" | "Defence" | "Biotech" | "Energy";

export interface Transaction {
  id: number;
  company: string;
  ticker: string;
  domain: string; // empty string → shows ticker fallback badge
  sector: Sector;
  role: Role;
  amount: string;
  date: string;
  year: number;
}

export const transactions: Transaction[] = [
  // domain verified ✓
  { id: 1,  company: "Terra Critical Minerals", ticker: "T92", domain: "t92.com.au",                sector: "Mining",      role: "Lead Manager",          amount: "$6.0M",  date: "Mar 2024", year: 2024 },
  { id: 2,  company: "Noviqtech",               ticker: "NVQ", domain: "noviqtech.com",              sector: "Technology",  role: "Lead Manager",          amount: "$4.5M",  date: "Nov 2023", year: 2023 },
  { id: 11, company: "DroneShield",             ticker: "DRO", domain: "droneshield.com",            sector: "Defence",     role: "Lead Manager",          amount: "$20.0M", date: "May 2021", year: 2021 },
  { id: 14, company: "Expert360",               ticker: "EX3", domain: "expert360.com",              sector: "Technology",  role: "Corporate Advisor",     amount: "—",      date: "Jun 2020", year: 2020 },
  { id: 7,  company: "Oneview Healthcare",      ticker: "ONE", domain: "oneviewhealthcare.com",      sector: "Technology",  role: "Cornerstone Investor",  amount: "$7.8M",  date: "Jul 2022", year: 2022 },
  { id: 8,  company: "Acusensus",               ticker: "ACE", domain: "acusensus.com",              sector: "Technology",  role: "Lead Manager",          amount: "$9.0M",  date: "Apr 2022", year: 2022 },

  // domain unverified — showing ticker fallback to avoid wrong logos
  { id: 3,  company: "Tasman Resources",        ticker: "TAS", domain: "",                           sector: "Mining",      role: "Joint Lead Manager",    amount: "$8.0M",  date: "Aug 2023", year: 2023 },
  { id: 4,  company: "Sweet Earth",             ticker: "SWE", domain: "",                           sector: "Biotech",     role: "Corporate Advisor",     amount: "$3.2M",  date: "Jun 2023", year: 2023 },
  { id: 5,  company: "Spectur",                 ticker: "SP3", domain: "",                           sector: "Technology",  role: "Lead Manager",          amount: "$5.5M",  date: "Feb 2023", year: 2023 },
  { id: 6,  company: "Cobre",                   ticker: "CBE", domain: "",                           sector: "Mining",      role: "Joint Lead Manager",    amount: "$12.0M", date: "Oct 2022", year: 2022 },
  { id: 9,  company: "Riedel Resources",        ticker: "RIE", domain: "",                           sector: "Mining",      role: "Lead Manager",          amount: "$4.0M",  date: "Jan 2022", year: 2022 },
  { id: 10, company: "Austral Resources",       ticker: "AR1", domain: "",                           sector: "Mining",      role: "Joint Lead Manager",    amount: "$15.0M", date: "Sep 2021", year: 2021 },
  { id: 12, company: "Syntara",                 ticker: "SNT", domain: "",                           sector: "Biotech",     role: "Research Coverage",     amount: "—",      date: "Mar 2021", year: 2021 },
  { id: 13, company: "Anax Metals",             ticker: "ANX", domain: "",                           sector: "Mining",      role: "Lead Manager",          amount: "$6.5M",  date: "Nov 2020", year: 2020 },
  { id: 15, company: "Halo Food Co.",           ticker: "HLF", domain: "",                           sector: "Biotech",     role: "Joint Lead Manager",    amount: "$5.0M",  date: "Feb 2020", year: 2020 },
];
