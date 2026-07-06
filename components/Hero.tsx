import { CompanyStats } from "@/types";
import OdometerPanel from "@/components/OdometerPanel";

export default function Hero({ stats }: { stats: CompanyStats }) {
  return (
    <section className="relative pt-[150px] pb-[100px] px-6 bg-gradient-to-b from-[#2B1252] via-purple-deep to-purple text-white overflow-hidden">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-14 items-center relative z-[2]">
        <div>
          <div className="eyebrow text-lilac">TAYARI RIDES LIMITED · UGANDA</div>
          <h1 className="font-display font-bold leading-[1.08] text-[clamp(34px,5vw,58px)] mt-4 mb-5">
            Own a Boda Today.
            <br />
            Pay in <span className="text-gold">Affordable Installments.</span>
          </h1>
          <p className="text-white/80 text-[17px] max-w-[480px] mb-8">
            Tayari Rides helps hardworking riders own motorcycles through
            flexible financing — simple applications, fair terms, and a bike
            in your hands fast.
          </p>
          <div className="flex gap-3.5 flex-wrap">
            <a href="/apply" className="btn btn-gold">
              Apply Now →
            </a>
            <a
              href="#how"
              className="btn border border-white/40 text-white hover:bg-white/10"
            >
              Learn More
            </a>
          </div>
        </div>
        <OdometerPanel stats={stats} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[220px] z-[1] opacity-90">
        <svg width="100%" height="220" viewBox="0 0 1180 220" preserveAspectRatio="none">
          <path
            d="M-50,220 C 250,60 550,200 650,120 S 1000,20 1250,80"
            stroke="rgba(244,180,0,0.5)"
            strokeWidth="3"
            strokeDasharray="14 12"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
}
