import { Transaction } from "@/data/transactions";
import CompanyLogo from "./CompanyLogo";

const roleColors: Record<string, string> = {
  "Lead Manager":         "bg-peak-teal/15 text-peak-teal",
  "Joint Lead Manager":   "bg-peak-teal/10 text-peak-teal-bright",
  "Cornerstone Investor": "bg-peak-gold/10 text-peak-gold",
  "Corporate Advisor":    "bg-white/10 text-peak-grey",
  "Research Coverage":    "bg-white/5 text-peak-grey/60",
};

export default function TransactionCard({ tx }: { tx: Transaction }) {
  return (
    <div className="bg-[#111412] border border-white/5 rounded-peak p-5 hover:border-peak-teal/30 transition-colors">
      {/* Logo */}
      <div className="mb-4">
        <CompanyLogo
          domain={tx.domain}
          ticker={tx.ticker}
          size={40}
          className="rounded-lg"
        />
      </div>

      <h3 className="text-peak-white font-semibold text-sm mb-0.5">{tx.company}</h3>
      <p className="text-peak-grey/50 text-xs mb-3">ASX: {tx.ticker}</p>

      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-peak-grey/50">Sector</span>
          <span className="text-peak-grey">{tx.sector}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-peak-grey/50">Amount</span>
          <span className="text-peak-teal font-semibold">{tx.amount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-peak-grey/50">Date</span>
          <span className="text-peak-grey">{tx.date}</span>
        </div>
      </div>

      <div className="mt-3">
        <span className={`inline-block text-xs px-2 py-0.5 rounded-full ${roleColors[tx.role] ?? "bg-white/5 text-peak-grey"}`}>
          {tx.role}
        </span>
      </div>
    </div>
  );
}
