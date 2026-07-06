import { STEP_LABELS } from "@/types/kyc";

export default function ProgressBar({ currentStep }: { currentStep: number }) {
  const pct = ((currentStep + 1) / STEP_LABELS.length) * 100;

  return (
    <div className="mb-9">
      <div className="flex justify-between items-baseline mb-2.5">
        <span className="eyebrow">
          STEP {currentStep + 1} OF {STEP_LABELS.length}
        </span>
        <span className="font-display font-semibold text-purple text-[15px]">
          {STEP_LABELS[currentStep]}
        </span>
      </div>
      <div className="h-2 rounded-full bg-lilac-soft overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple to-gold rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="hidden md:flex justify-between mt-2">
        {STEP_LABELS.map((label, i) => (
          <span
            key={label}
            className={`text-[10.5px] font-mono ${
              i <= currentStep ? "text-purple font-semibold" : "text-ink/35"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
        ))}
      </div>
    </div>
  );
}
