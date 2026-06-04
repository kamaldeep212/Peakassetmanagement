import { Research } from "@/data/research";
import CompanyLogo from "./CompanyLogo";

const typeColors: Record<string, string> = {
  "Company Snapshot":         "bg-peak-teal/15 text-peak-teal",
  "Initiation/Research Note": "bg-peak-gold/15 text-peak-gold",
  "Commissioned Note":        "bg-peak-blue/20 text-peak-teal-bright",
  "Desk Note":                "bg-white/10 text-peak-grey",
};

interface ResearchCardProps {
  item: Research;
  onDownload?: () => void;
}

export default function ResearchCard({ item, onDownload }: ResearchCardProps) {
  return (
    <div className="bg-[#111412] border border-white/5 rounded-peak p-5 hover:border-peak-teal/30 transition-colors flex flex-col">
      {/* Logo + type badge row */}
      <div className="flex items-center justify-between mb-4">
        <CompanyLogo domain={item.domain} ticker={item.ticker} size={36} className="rounded-lg" />
        <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[item.type] ?? "bg-white/5 text-peak-grey"}`}>
          {item.type}
        </span>
      </div>

      <h3 className="text-peak-white font-semibold text-sm mb-0.5">{item.company}</h3>
      <p className="text-peak-grey/50 text-xs mb-2">ASX: {item.ticker} &middot; {item.sector}</p>

      <p className="text-peak-grey/70 text-xs leading-relaxed flex-1 mb-4">{item.summary}</p>

      <div className="flex items-center justify-between">
        <span className="text-peak-grey/40 text-xs">{item.date}</span>
        <button
          onClick={onDownload}
          className="text-xs font-semibold text-peak-teal hover:text-peak-teal-bright transition-colors flex items-center gap-1"
        >
          Download report
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
