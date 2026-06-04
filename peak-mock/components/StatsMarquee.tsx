"use client";

const stats = [
  { value: "$1B+",     label: "Capital raised" },
  { value: "300+",     label: "Transactions" },
  { value: "1,250+",   label: "Active trading accounts" },
  { value: "$100M+",   label: "Funds on HIN" },
  { value: "36,000+",  label: "Investor community" },
  { value: "18",       label: "Companies taken public" },
];

const doubled = [...stats, ...stats];

export default function StatsMarquee() {
  return (
    <div
      className="border-y overflow-hidden py-5"
      style={{
        borderColor: "rgba(255,255,255,0.05)",
        background: "rgba(11,13,12,0.9)",
      }}
    >
      <div className="marquee-track">
        {doubled.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-10 shrink-0 px-10"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-bold text-peak-white tabular-nums">
                {s.value}
              </span>
              <span className="text-[11px] text-peak-grey/40 uppercase tracking-wider whitespace-nowrap">
                {s.label}
              </span>
            </div>
            <span
              className="text-peak-teal"
              style={{ opacity: 0.2, fontSize: "1.25rem" }}
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
