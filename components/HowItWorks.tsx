const STEPS = [
  {
    num: "01",
    title: "Fill Application",
    body: "Complete your digital KYC form — personal, residence, and employment details, plus your two guarantors.",
  },
  {
    num: "02",
    title: "Document Verification",
    body: "A field officer verifies your ID, address, and guarantor details, in person or by GPS-pinned visit.",
  },
  {
    num: "03",
    title: "Loan Approval",
    body: "Our credit team reviews your file and confirms your deposit, repayment plan, and installment schedule.",
  },
  {
    num: "04",
    title: "Receive Motorcycle",
    body: "Sign your agreement, pay your deposit, and ride off on your new motorcycle the same day.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-24 px-6 bg-cloud">
      <div className="max-w-[1180px] mx-auto">
        <div className="max-w-[640px] mb-14 reveal">
          <div className="eyebrow">THE ROUTE TO OWNERSHIP</div>
          <h2 className="font-display font-bold text-[clamp(28px,3.4vw,40px)] mt-2.5">
            Four stops between you and your own boda.
          </h2>
          <p className="text-ink/70 mt-3.5">
            Every application follows the same road — in this order, every
            time, so nothing gets skipped.
          </p>
        </div>
        <div className="relative pt-5 reveal">
          <div className="road-line absolute left-[29px] top-5 bottom-5 w-[3px]" />
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`grid grid-cols-[60px_1fr] gap-6 relative ${
                i !== STEPS.length - 1 ? "mb-11" : ""
              }`}
            >
              <div className="w-[60px] h-[60px] rounded-full bg-purple text-gold flex items-center justify-center font-mono font-semibold text-[13px] border-4 border-white shadow-[0_0_0_3px_var(--lilac)] relative z-[2] text-center leading-tight">
                {step.num}
              </div>
              <div className="bg-white border border-[--line] rounded-2xl px-6 py-5 shadow-card">
                <h4 className="text-lg font-display font-semibold mb-1.5">
                  {step.title}
                </h4>
                <p className="text-[14.5px] text-ink/65">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
