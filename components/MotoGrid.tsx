"use client";

import { useMemo, useState } from "react";
import { Motorcycle } from "@/types";
import MotoCard from "@/components/MotoCard";

export default function MotoGrid({
  motorcycles,
}: {
  motorcycles: Motorcycle[];
}) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");

  const brands = useMemo(
    () => ["all", ...Array.from(new Set(motorcycles.map((m) => m.brand)))],
    [motorcycles]
  );

  const filtered = motorcycles.filter((m) => {
    const matchesBrand = brand === "all" || m.brand === brand;
    const q = query.toLowerCase();
    const matchesQuery =
      m.brand.toLowerCase().includes(q) || m.model.toLowerCase().includes(q);
    return matchesBrand && matchesQuery;
  });

  return (
    <section id="motorcycles" className="py-24 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="max-w-[640px] mb-14 reveal">
          <div className="eyebrow">AVAILABLE MOTORCYCLES</div>
          <h2 className="font-display font-bold text-[clamp(28px,3.4vw,40px)] mt-2.5">
            Choose your bike, see your real installment.
          </h2>
          <p className="text-ink/70 mt-3.5">
            All prices include deposit and weekly/monthly plans — no
            surprises at the branch.
          </p>
        </div>

        <div className="flex gap-2.5 flex-wrap mb-9 reveal">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by brand or model..."
            className="flex-1 min-w-[220px] px-4 py-2.5 rounded-full border-[1.5px] border-[--line] text-sm"
          />
          {brands.map((b) => (
            <button
              key={b}
              onClick={() => setBrand(b)}
              className={`px-4.5 px-[18px] py-2.5 rounded-full border-[1.5px] text-[13.5px] font-semibold transition-all ${
                brand === b
                  ? "bg-purple text-white border-purple"
                  : "bg-white border-[--line] hover:bg-purple hover:text-white hover:border-purple"
              }`}
            >
              {b === "all" ? "All Brands" : b}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-ink/60 text-sm">
            No motorcycles match that search. Try a different brand or model.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((m) => (
              <MotoCard key={m.id} moto={m} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
