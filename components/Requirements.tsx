const REQUIREMENTS = [
  "National ID",
  "LC1 / Chairman's Recommendation Letter",
  "Passport Photo",
  "Guarantor One",
  "Guarantor Two",
  "Proof of Residence",
  "Valid Phone Number",
];

export default function Requirements() {
  return (
    <section id="requirements" className="py-24 px-6 bg-cloud">
      <div className="max-w-[1180px] mx-auto">
        <div className="max-w-[640px] mb-14 reveal">
          <div className="eyebrow">WHAT YOU&apos;LL NEED</div>
          <h2 className="font-display font-bold text-[clamp(28px,3.4vw,40px)] mt-2.5">
            Loan requirements, laid out plainly.
          </h2>
          <p className="text-ink/70 mt-3.5">
            Have these ready before you start your application to move
            through verification faster.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4.5 gap-[18px] reveal">
          {REQUIREMENTS.map((req, i) => (
            <div
              key={req}
              className="bg-white border border-[--line] rounded-2xl p-5.5 p-[22px]"
            >
              <div className="font-mono text-gold-deep font-bold text-[13px]">
                DOC · {String(i + 1).padStart(2, "0")}
              </div>
              <h4 className="text-[15.5px] font-display font-semibold mt-2.5">
                {req}
              </h4>
            </div>
          ))}
          <div className="bg-purple text-white rounded-2xl p-5.5 p-[22px]">
            <div className="font-mono text-gold font-bold text-[13px]">
              READY?
            </div>
            <h4 className="text-[15.5px] font-display font-semibold mt-2.5">
              Start your application now
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
