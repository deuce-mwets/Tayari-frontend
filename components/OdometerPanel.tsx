"use client";

import { useEffect, useRef, useState } from "react";
import { CompanyStats } from "@/types";

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const step = Math.max(1, Math.round(target / 60));
    const iv = setInterval(() => {
      setValue((cur) => {
        const next = cur + step;
        if (next >= target) {
          clearInterval(iv);
          return target;
        }
        return next;
      });
    }, 20);
    return () => clearInterval(iv);
  }, [active, target]);
  return value;
}

export default function OdometerPanel({ stats }: { stats: CompanyStats }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const financed = useCountUp(stats.motorcyclesFinanced, active);
  const clients = useCountUp(stats.happyClients, active);
  const branches = useCountUp(stats.branches, active);
  const successRate = useCountUp(stats.loanSuccessRate, active);

  const rows: [string, number, string?][] = [
    ["Motorcycles Financed", financed],
    ["Happy Clients", clients],
    ["Branches", branches],
    ["Loan Success Rate", successRate, "%"],
  ];

  return (
    <div
      ref={ref}
      className="bg-white/[0.06] border border-white/[0.14] rounded-2xl p-6 backdrop-blur-md"
    >
      <div className="eyebrow text-lilac">LIVE DASHBOARD</div>
      {rows.map(([label, value, suffix]) => (
        <div
          key={label}
          className="flex justify-between py-3.5 border-b border-dashed border-white/15 last:border-none"
        >
          <span className="text-sm text-white/65">{label}</span>
          <span className="font-mono text-xl font-semibold text-gold">
            {value.toLocaleString()}
            {suffix ?? ""}
          </span>
        </div>
      ))}
    </div>
  );
}
