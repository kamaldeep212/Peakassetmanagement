"use client";

import { useState } from "react";

type FormVariant = "invest" | "contact";

interface LeadFormProps {
  variant: FormVariant;
}

export default function LeadForm({ variant }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", message: "",
    investorType: "", sectors: [] as string[], ticketSize: "",
  });

  const sectors = ["Mining", "Technology", "Defence", "Biotech", "Energy"];
  const ticketSizes = ["Under $10K", "$10K–$50K", "$50K–$250K", "$250K–$1M", "$1M+"];

  const toggleSector = (s: string) => {
    setForm((f) => ({
      ...f,
      sectors: f.sectors.includes(s) ? f.sectors.filter((x) => x !== s) : [...f.sectors, s],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-14 h-14 rounded-full bg-peak-teal/15 flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-peak-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-peak-white font-semibold text-xl mb-2">Message received</h3>
        <p className="text-peak-grey/70">
          {variant === "invest"
            ? "Thanks for your interest. The Peak team will be in touch shortly."
            : "Thanks for reaching out. We'll be in touch shortly."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-peak-grey mb-1.5" htmlFor="lf-name">Name *</label>
          <input
            id="lf-name" type="text" required
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-peak-white placeholder-peak-grey/30 focus:outline-none focus:border-peak-teal transition-colors"
            placeholder="Jane Smith"
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-peak-grey mb-1.5" htmlFor="lf-email">Email *</label>
          <input
            id="lf-email" type="email" required
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-peak-white placeholder-peak-grey/30 focus:outline-none focus:border-peak-teal transition-colors"
            placeholder="jane@example.com"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-peak-grey mb-1.5" htmlFor="lf-phone">Phone</label>
        <input
          id="lf-phone" type="tel"
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-peak-white placeholder-peak-grey/30 focus:outline-none focus:border-peak-teal transition-colors"
          placeholder="+61 4XX XXX XXX"
          value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>

      {variant === "invest" && (
        <>
          <div>
            <label className="block text-xs font-semibold text-peak-grey mb-1.5" htmlFor="lf-investorType">Investor type *</label>
            <select
              id="lf-investorType" required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-peak-white focus:outline-none focus:border-peak-teal transition-colors"
              value={form.investorType} onChange={(e) => setForm({ ...form, investorType: e.target.value })}
            >
              <option value="" className="bg-[#111412]">Select…</option>
              <option value="retail" className="bg-[#111412]">Retail</option>
              <option value="wholesale" className="bg-[#111412]">Wholesale</option>
              <option value="institutional" className="bg-[#111412]">Institutional</option>
            </select>
          </div>

          <div>
            <p className="text-xs font-semibold text-peak-grey mb-2">Sectors of interest</p>
            <div className="flex flex-wrap gap-2">
              {sectors.map((s) => (
                <button
                  key={s} type="button"
                  onClick={() => toggleSector(s)}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                    form.sectors.includes(s)
                      ? "border-peak-teal bg-peak-teal/15 text-peak-teal"
                      : "border-white/10 text-peak-grey/60 hover:border-peak-teal/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-peak-grey mb-1.5" htmlFor="lf-ticketSize">Typical ticket size</label>
            <select
              id="lf-ticketSize"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-peak-white focus:outline-none focus:border-peak-teal transition-colors"
              value={form.ticketSize} onChange={(e) => setForm({ ...form, ticketSize: e.target.value })}
            >
              <option value="" className="bg-[#111412]">Select…</option>
              {ticketSizes.map((t) => (
                <option key={t} value={t} className="bg-[#111412]">{t}</option>
              ))}
            </select>
          </div>
        </>
      )}

      {variant === "contact" && (
        <div>
          <label className="block text-xs font-semibold text-peak-grey mb-1.5" htmlFor="lf-message">Message *</label>
          <textarea
            id="lf-message" required rows={5}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-peak-white placeholder-peak-grey/30 focus:outline-none focus:border-peak-teal transition-colors resize-none"
            placeholder="How can we help?"
            value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full py-3 bg-peak-teal text-white font-semibold text-sm rounded-lg hover:bg-peak-teal-bright transition-colors"
      >
        {variant === "invest" ? "Register interest" : "Send message"}
      </button>
    </form>
  );
}
