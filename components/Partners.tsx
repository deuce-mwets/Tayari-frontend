const PARTNERS = [
  "Eagle General Traders (U) Limited",
  "Verma Co",
  "Yuvraj International (U) Ltd",
  "Kevla",
  "Spiro",
];

export default function Partners() {
  const track = [...PARTNERS, ...PARTNERS];

  return (
    <section className="py-16 px-6 bg-cloud overflow-hidden">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center mb-10 reveal">
          <div className="eyebrow justify-center flex">OUR PARTNERS</div>
          <h2 className="font-display font-bold text-[clamp(24px,2.8vw,32px)] mt-2.5">
            Trusted alongside leading suppliers.
          </h2>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cloud to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cloud to-transparent z-10" />

        <div className="marquee-track flex gap-4 w-max">
          {track.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center justify-center px-8 py-6 bg-white border border-[--line] rounded-2xl shadow-card min-w-[240px] whitespace-nowrap"
            >
              <span className="font-display font-semibold text-[15px] text-purple-deep">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}