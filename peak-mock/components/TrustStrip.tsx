"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const stats = [
  { value: 1, suffix: "B+", prefix: "$", label: "Capital raised" },
  { value: 300, suffix: "+", prefix: "", label: "Transactions" },
  { value: 1250, suffix: "+", prefix: "", label: "Active trading accounts" },
  { value: 100, suffix: "M+", prefix: "$", label: "Funds on HIN" },
  { value: 36000, suffix: "+", prefix: "", label: "Investor community" },
];

function CountUp({ target, prefix, suffix }: { target: number; prefix: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) { setCount(target); return; }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, reduced]);

  const display = count >= 1000 ? (count / 1000).toFixed(count % 1000 === 0 ? 0 : 1) + "K" : count.toString();
  const finalDisplay = target >= 1000 && target < 1000000
    ? (target / 1000) % 1 === 0
      ? (target / 1000).toString() + "K"
      : (target / 1000).toFixed(1) + "K"
    : target.toString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count === target ? finalDisplay : display}{suffix}
    </span>
  );
}

export default function TrustStrip() {
  return (
    <section className="border-y border-white/5 bg-[#0f1110] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-3xl font-bold text-peak-teal">
                <CountUp target={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="text-xs text-peak-grey/60 mt-1 uppercase tracking-wider">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
