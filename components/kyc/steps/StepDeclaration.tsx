"use client";

import { Declaration } from "@/types/kyc";
import CameraCapture from "@/components/kyc/CameraCapture";
import SignaturePad from "@/components/kyc/SignaturePad";

const CHECKS: { key: keyof Omit<Declaration, "signatureDataUrl">; label: string }[] = [
  { key: "infoIsTrue", label: "Information provided is true." },
  { key: "agreeCreditCheck", label: "I agree to credit verification." },
  {
    key: "authorizeProcessing",
    label: "I authorize Tayari Rides Limited to process my information.",
  },
];

export default function StepDeclaration({
  value,
  onChange,
  onLivePhotoCapture,
}: {
  value: Declaration;
  onChange: (v: Declaration) => void;
  onLivePhotoCapture?: (dataUrl: string) => void;
}) {
  function toggle(key: keyof Omit<Declaration, "signatureDataUrl">) {
    onChange({ ...value, [key]: !value[key] });
  }

  return (
    <div className="grid grid-cols-1 gap-7">
      {onLivePhotoCapture && (
        <CameraCapture label="Live Applicant Photo" onCapture={onLivePhotoCapture} />
      )}

      <div className="rounded-xl border-[1.5px] border-[--line] bg-cloud p-5">
        <p className="text-[13px] font-semibold mb-3">Declaration</p>
        <div className="grid gap-3">
          {CHECKS.map((c) => (
            <label key={c.key} className="flex items-start gap-3 text-[13.5px] cursor-pointer">
              <input
                type="checkbox"
                checked={value[c.key]}
                onChange={() => toggle(c.key)}
                className="mt-0.5 w-4 h-4 accent-purple"
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      <SignaturePad onChange={(dataUrl) => onChange({ ...value, signatureDataUrl: dataUrl })} />
    </div>
  );
}
