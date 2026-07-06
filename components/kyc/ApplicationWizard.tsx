"use client";

import { useState } from "react";
import {
  createEmptyApplication,
  STEP_LABELS,
  KYCApplication,
} from "@/types/kyc";
import { Motorcycle } from "@/types";
import { submitApplication } from "@/lib/kyc-api";
import ProgressBar from "@/components/kyc/ProgressBar";
import StepPersonalInfo from "@/components/kyc/steps/StepPersonalInfo";
import StepResidence from "@/components/kyc/steps/StepResidence";
import StepLoanDetails from "@/components/kyc/steps/StepLoanDetails";
import StepDocuments from "@/components/kyc/steps/StepDocuments";
import StepGuarantor from "@/components/kyc/steps/StepGuarantor";
import StepReview from "@/components/kyc/steps/StepReview";
import StepDeclaration from "@/components/kyc/steps/StepDeclaration";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

function isStepValid(step: number, app: KYCApplication): boolean {
  switch (step) {
    case 0: {
      const a = app.applicant;
      return !!(a.fullName && a.dateOfBirth && a.gender && a.nationalId && a.phone && a.occupation && a.monthlyIncome);
    }
    case 1: {
      const r = app.residence;
      return !!(r.district && r.cityTown && r.village && r.physicalAddress);
    }
    case 2: {
      const l = app.loan;
      return !!(l.motorcycleId && l.loanAmount && l.depositPaid && l.repaymentPlan);
    }
    case 3: {
      // Passport photo and both ID sides are the minimum to proceed;
      // other documents can be added by a field officer later.
      return !!(app.documents.passportPhoto.file && app.documents.idFront.file && app.documents.idBack.file);
    }
    case 4:
      return !!(app.guarantorOne.fullName && app.guarantorOne.nationalId && app.guarantorOne.phone && app.guarantorOne.relationship);
    case 5:
      return !!(app.guarantorTwo.fullName && app.guarantorTwo.nationalId && app.guarantorTwo.phone && app.guarantorTwo.relationship);
    case 6:
      return true;
    case 7:
      return !!(
        app.declaration.infoIsTrue &&
        app.declaration.agreeCreditCheck &&
        app.declaration.authorizeProcessing &&
        app.declaration.signatureDataUrl
      );
    default:
      return true;
  }
}

export default function ApplicationWizard({
  motorcycles,
  initialMotorcycleId,
}: {
  motorcycles: Motorcycle[];
  initialMotorcycleId?: string;
}) {
  const [step, setStep] = useState(0);
  const [app, setApp] = useState<KYCApplication>(() => {
    const base = createEmptyApplication();
    const moto = motorcycles.find((m) => m.id === initialMotorcycleId);
    if (moto) {
      base.loan.motorcycleId = moto.id;
      base.loan.loanAmount = String(moto.price);
      base.loan.depositPaid = String(moto.deposit);
    }
    return base;
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [attemptedNext, setAttemptedNext] = useState(false);

  const valid = isStepValid(step, app);
  const lastStep = step === STEP_LABELS.length - 1;

  function goNext() {
    if (!valid) {
      setAttemptedNext(true);
      return;
    }
    setAttemptedNext(false);
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setAttemptedNext(false);
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit() {
    if (!valid) {
      setAttemptedNext(true);
      return;
    }
    setStatus("submitting");
    setErrorMsg(null);
    try {
      await submitApplication(app);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        "We couldn't reach the server to submit your application. Please check your connection and try again, or visit a branch."
      );
      console.error("[kyc] submission failed:", err);
    }
  }

  if (status === "success") {
    return (
      <div className="max-w-[560px] mx-auto text-center py-20 px-6">
        <div className="w-16 h-16 rounded-full bg-lilac-soft text-purple flex items-center justify-center text-2xl mx-auto mb-6">
          ✓
        </div>
        <h2 className="font-display font-bold text-[28px] mb-3">Application Received</h2>
        <p className="text-ink/65 text-[15px]">
          Thank you, {app.applicant.fullName.split(" ")[0] || "rider"}. A Tayari Rides field
          officer will contact you within 1–2 business days to verify your details.
        </p>
        <a href="/" className="btn btn-gold mt-8 inline-flex">
          Back to Home
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-[820px] mx-auto py-16 px-6">
      <ProgressBar currentStep={step} />

      <div className="bg-white border border-[--line] rounded-2xl p-6 sm:p-8 shadow-card">
        {step === 0 && (
          <StepPersonalInfo value={app.applicant} onChange={(v) => setApp({ ...app, applicant: v })} />
        )}
        {step === 1 && (
          <StepResidence value={app.residence} onChange={(v) => setApp({ ...app, residence: v })} />
        )}
        {step === 2 && (
          <StepLoanDetails
            value={app.loan}
            onChange={(v) => setApp({ ...app, loan: v })}
            motorcycles={motorcycles}
          />
        )}
        {step === 3 && (
          <StepDocuments value={app.documents} onChange={(v) => setApp({ ...app, documents: v })} />
        )}
        {step === 4 && (
          <StepGuarantor
            title="Guarantor One"
            value={app.guarantorOne}
            onChange={(v) => setApp({ ...app, guarantorOne: v })}
            storageKeyPrefix="guarantor1"
          />
        )}
        {step === 5 && (
          <StepGuarantor
            title="Guarantor Two"
            value={app.guarantorTwo}
            onChange={(v) => setApp({ ...app, guarantorTwo: v })}
            storageKeyPrefix="guarantor2"
          />
        )}
        {step === 6 && <StepReview app={app} motorcycles={motorcycles} />}
        {step === 7 && (
          <StepDeclaration
            value={app.declaration}
            onChange={(v) => setApp({ ...app, declaration: v })}
          />
        )}

        {attemptedNext && !valid && (
          <p className="text-[13px] text-red-700 mt-5">
            Please complete all required fields before continuing.
          </p>
        )}
        {status === "error" && errorMsg && (
          <p className="text-[13px] text-red-700 mt-5">{errorMsg}</p>
        )}
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="btn btn-outline disabled:opacity-40"
        >
          ← Back
        </button>
        {!lastStep ? (
          <button type="button" onClick={goNext} className="btn btn-gold">
            Continue →
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={status === "submitting"}
            className="btn btn-gold disabled:opacity-60"
          >
            {status === "submitting" ? "Submitting..." : "Submit Application"}
          </button>
        )}
      </div>
    </div>
  );
}
