import { CompanyStats } from "@/types";

const VALUES = [
  "Transparent pricing — no hidden fees on any loan",
  "Local field officers who verify in person, not just on paper",
  "Flexible weekly or monthly repayment plans",
  "Support that continues after the bike is delivered",
];

export default function About({ stats }: { stats: CompanyStats }) {
  const statCards: [string, string | number][] = [
    ["Motorcycles Financed", stats.motorcyclesFinanced.toLocaleString()],
    ["Happy Clients", stats.happyClients.toLocaleString()],
    ["Branches Nationwide", stats.branches],
    ["Loan Success Rate", `${stats.loanSuccessRate}%`],
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div className="reveal">
          <div className="eyebrow">WHO WE ARE</div>
          <h2 className="font-display font-bold text-[clamp(28px,3.4vw,40px)] mt-2.5">
            Built for riders who are ready to own, not just borrow.
          </h2>
          <p className="text-ink/70 text-[15.5px] mt-4 mb-4">
            Tayari Rides Limited is a Ugandan motorcycle financing company
            connecting hardworking boda boda riders with a clear, honest path
            to ownership. We handle verification, financing, and after-sale
            support so riders can focus on the road.
          </p>
          <p className="text-ink/70 text-[15.5px] mb-4">
            <strong>Mission:</strong> To make motorcycle ownership achievable
            for every committed rider in Uganda through fair, transparent
            financing.
          </p>
          <p className="text-ink/70 text-[15.5px] mb-4">
            <strong>Vision:</strong> A Uganda where every boda rider owns the
            machine that powers their livelihood.
          </p>
          <ul className="grid gap-3 mt-5">
            {VALUES.map((v) => (
              <li key={v} className="flex gap-3 items-start text-[14.5px]">
                <span className="text-gold-deep font-bold">—</span>
                {v}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4 reveal">
          {statCards.map(([label, value]) => (
            <div
              key={label}
              className="bg-white border border-[--line] rounded-2xl p-6 shadow-card"
            >
              <div className="font-mono text-3xl font-semibold text-purple">
                {value}
              </div>
              <div className="text-[13px] text-ink/60 mt-1.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
