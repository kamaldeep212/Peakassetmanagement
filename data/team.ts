export interface Member {
  id: number;
  name: string;
  title: string;
  bio: string;
  linkedin?: string;
}

export const team: Member[] = [
  {
    id: 1,
    name: "Niv Dagan",
    title: "Founder & Executive Director",
    bio: "Niv founded Peak in 2013. He previously headed HC Securities, spent three years growing Halifax Investment's capital markets division, and worked the wholesale desk at Macquarie Bank, servicing institutional, intermediary and offshore clients. He takes an active approach to managing client funds and is focused on backing strong management teams and helping Australian companies expand into North American markets. Non-Executive Director of Terra Critical Minerals (ASX:T92) and Noviqtech (ASX:NVQ).",
    linkedin: "https://linkedin.com",
  },
  {
    id: 2,
    name: "Ali Ukani",
    title: "Partner",
    bio: "Ali holds a Master's in Environment from the University of Melbourne, a Master's in Business Management, a Bachelor's in Financial Markets, and is a Certified Associate in Project Management (CAPM-PMI). He brings a corporate strategy and business-development background and a finance-led approach to sustainable investment.",
    linkedin: "https://linkedin.com",
  },
  {
    id: 3,
    name: "Louis Varrasso",
    title: "Director",
    bio: "Louis spent four years at Asenna Wealth Solutions across the trading and corporate advisory desk, offering portfolio management and trading strategies to wholesale and retail clients. Prior to capital markets he worked in mineral recovery at Newmont. Non-Executive Director of Tasman Resources (ASX:TAS).",
    linkedin: "https://linkedin.com",
  },
  {
    id: 4,
    name: "Liam Ribush",
    title: "Investment Analyst",
    bio: "Liam holds a Bachelor of Business with a double major in Economics and Finance. He prepares company research reports, manages internal operations and identifies investment opportunities across public and private markets, with a strong interest in sustainable innovation and emerging technologies.",
    linkedin: "https://linkedin.com",
  },
];
