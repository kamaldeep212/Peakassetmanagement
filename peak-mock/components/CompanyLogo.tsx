"use client";

import { useState } from "react";

// Publishable key — safe for client-side use (read-only, domain-restricted)
const LOGO_DEV_PK = "pk_FzXna8cjQYGrLM-3DT9dqQ";

interface CompanyLogoProps {
  domain: string;
  ticker: string;
  /** px size passed to logo.dev (width = height) */
  size?: number;
  className?: string;
}

export default function CompanyLogo({
  domain,
  ticker,
  size = 40,
  className = "",
}: CompanyLogoProps) {
  const [failed, setFailed] = useState(false);

  const abbreviation = ticker.slice(0, 3).toUpperCase();

  // Fallback badge — shown immediately if no domain or after load error
  if (!domain || failed) {
    return (
      <Fallback abbreviation={abbreviation} size={size} className={className} />
    );
  }

  const src = `https://img.logo.dev/${domain}?token=${LOGO_DEV_PK}&size=${size * 2}&format=png`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`${ticker} logo`}
      width={size}
      height={size}
      className={`object-contain ${className}`}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

function Fallback({
  abbreviation,
  size,
  className,
}: {
  abbreviation: string;
  size: number;
  className: string;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: "rgba(0,144,156,0.1)",
        border: "1px solid rgba(0,144,156,0.2)",
      }}
    >
      <span
        className="font-bold text-peak-teal tabular-nums"
        style={{ fontSize: Math.round(size * 0.3) }}
      >
        {abbreviation}
      </span>
    </div>
  );
}
