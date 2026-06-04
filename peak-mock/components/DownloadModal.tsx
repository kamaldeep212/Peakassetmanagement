"use client";

import { useState } from "react";

interface DownloadModalProps {
  onClose: () => void;
}

export default function DownloadModal({ onClose }: DownloadModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", investorType: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.investorType) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111412] border border-white/10 rounded-[10px] w-full max-w-md p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-peak-grey/50 hover:text-peak-white transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full bg-peak-teal/15 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-peak-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-peak-white font-semibold text-lg mb-2">You&apos;re all set</h3>
            <p className="text-peak-grey/70 text-sm mb-6">Your report is ready to download.</p>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-block px-5 py-2.5 bg-peak-teal text-white font-semibold text-sm rounded-lg hover:bg-peak-teal-bright transition-colors"
            >
              Download report (placeholder)
            </a>
          </div>
        ) : (
          <>
            <h2 className="text-peak-white font-bold text-lg mb-1">Download the full report</h2>
            <p className="text-xs text-peak-grey/50 mb-6">
              This research is general advice only and does not consider your objectives, financial situation or needs.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-peak-grey mb-1" htmlFor="dl-name">Name</label>
                <input
                  id="dl-name"
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-peak-white placeholder-peak-grey/30 focus:outline-none focus:border-peak-teal transition-colors"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-peak-grey mb-1" htmlFor="dl-email">Email</label>
                <input
                  id="dl-email"
                  type="email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-peak-white placeholder-peak-grey/30 focus:outline-none focus:border-peak-teal transition-colors"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-peak-grey mb-1" htmlFor="dl-type">Investor type</label>
                <select
                  id="dl-type"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-peak-white focus:outline-none focus:border-peak-teal transition-colors"
                  value={form.investorType}
                  onChange={(e) => setForm({ ...form, investorType: e.target.value })}
                >
                  <option value="" className="bg-[#111412]">Select…</option>
                  <option value="retail" className="bg-[#111412]">Retail</option>
                  <option value="wholesale" className="bg-[#111412]">Wholesale</option>
                  <option value="institutional" className="bg-[#111412]">Institutional</option>
                  <option value="corporate" className="bg-[#111412]">Corporate</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-peak-teal text-white font-semibold text-sm rounded-lg hover:bg-peak-teal-bright transition-colors"
              >
                Download
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
