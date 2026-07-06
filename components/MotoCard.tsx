import { Motorcycle } from "@/types";

function formatUGX(n: number) {
  return `UGX ${n.toLocaleString()}`;
}

export default function MotoCard({ moto }: { moto: Motorcycle }) {
  return (
    <div className="bg-white border border-[--line] rounded-xl2 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300">
      <div className="h-[170px] bg-gradient-to-br from-lilac-soft to-cloud flex items-center justify-center relative">
        <span className="absolute top-3.5 right-3.5 bg-purple-deep text-gold font-mono text-xs px-2.5 py-1 rounded-lg font-semibold">
          {moto.cc}
        </span>
        <svg width="120" height="70" viewBox="0 0 120 70" fill="none">
          <circle cx="26" cy="52" r="14" stroke="#4E1F8F" strokeWidth="4" />
          <circle cx="94" cy="52" r="14" stroke="#4E1F8F" strokeWidth="4" />
          <path
            d="M26 52 L52 30 L70 30 L94 52 M52 30 L46 18 L62 18 M70 30 L64 44 L94 44"
            stroke="#4E1F8F"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="p-5.5 p-[22px]">
        <div className="text-[12.5px] text-purple font-semibold uppercase tracking-wide">
          {moto.brand}
        </div>
        <h4 className="text-[19px] font-display font-semibold">{moto.model}</h4>
        <div className="flex justify-between my-4 py-3.5 border-t border-b border-dashed border-[--line]">
          <div>
            <div className="text-[11.5px] uppercase tracking-wide text-ink/55">
              Deposit
            </div>
            <div className="font-mono font-semibold text-[15px] mt-0.5">
              {formatUGX(moto.deposit)}
            </div>
          </div>
          <div>
            <div className="text-[11.5px] uppercase tracking-wide text-ink/55">
              Weekly
            </div>
            <div className="font-mono font-semibold text-[15px] mt-0.5">
              {formatUGX(moto.weeklyInstallment)}
            </div>
          </div>
          <div>
            <div className="text-[11.5px] uppercase tracking-wide text-ink/55">
              Monthly
            </div>
            <div className="font-mono font-semibold text-[15px] mt-0.5">
              {formatUGX(moto.monthlyInstallment)}
            </div>
          </div>
        </div>
        <a
          href={`/apply?motorcycle=${moto.id}`}
          className="btn btn-outline w-full justify-center mt-1.5"
        >
          Apply for this Bike
        </a>
      </div>
    </div>
  );
}
