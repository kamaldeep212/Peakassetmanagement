export interface Quote {
  id: number;
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Quote[] = [
  {
    id: 1,
    quote:
      "[Placeholder — pending Peak's approved wording.] Peak's support has been invaluable from our Series A through to listing. They genuinely understand our space and stayed in our corner long after the capital was raised.",
    name: "Bridget Loudon",
    role: "CEO & Founder, Expert360",
  },
  {
    id: 2,
    quote:
      "[Placeholder — pending Peak's approved wording.] The team at Peak brought deep sector knowledge and a network that opened doors we simply couldn't have accessed on our own.",
    name: "Andrew Vigar",
    role: "Executive Chairman, Terra Uranium",
  },
  {
    id: 3,
    quote:
      "[Placeholder — pending Peak's approved wording.] Working with Peak felt like having a true partner, not just a broker. Their co-invest model meant we knew they believed in the business as much as we did.",
    name: "Peter Espig",
    role: "CEO, Sweet Earth",
  },
];
