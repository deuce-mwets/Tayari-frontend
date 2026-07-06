import { KYCApplication } from "@/types/kyc";
import { Motorcycle } from "@/types";

function ReviewRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2 border-b border-dashed border-[--line] last:border-none">
      <span className="text-[13px] text-ink/55">{label}</span>
      <span className="text-[13.5px] font-medium text-right">{value}</span>
    </div>
  );
}

function ReviewCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[--line] rounded-2xl p-6">
      <h4 className="font-display font-semibold text-[15px] text-purple mb-3">{title}</h4>
      {children}
    </div>
  );
}

export default function StepReview({
  app,
  motorcycles,
}: {
  app: KYCApplication;
  motorcycles: Motorcycle[];
}) {
  const moto = motorcycles.find((m) => m.id === app.loan.motorcycleId);
  const docsAttached = (docs: Record<string, { file: File | null }>) =>
    Object.values(docs).filter((d) => d.file).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <ReviewCard title="Personal Information">
        <ReviewRow label="Full Name" value={app.applicant.fullName} />
        <ReviewRow label="Date of Birth" value={app.applicant.dateOfBirth} />
        <ReviewRow label="National ID" value={app.applicant.nationalId} />
        <ReviewRow label="Phone" value={app.applicant.phone} />
        <ReviewRow label="Occupation" value={app.applicant.occupation} />
        <ReviewRow label="Monthly Income" value={app.applicant.monthlyIncome && `UGX ${Number(app.applicant.monthlyIncome).toLocaleString()}`} />
      </ReviewCard>

      <ReviewCard title="Residence">
        <ReviewRow label="District" value={app.residence.district} />
        <ReviewRow label="Village" value={app.residence.village} />
        <ReviewRow label="Address" value={app.residence.physicalAddress} />
        <ReviewRow label="GPS Pin" value={app.residence.gpsLat ? `${app.residence.gpsLat}, ${app.residence.gpsLng}` : ""} />
      </ReviewCard>

      <ReviewCard title="Loan Details">
        <ReviewRow label="Motorcycle" value={moto ? `${moto.brand} ${moto.model}` : ""} />
        <ReviewRow label="Loan Amount" value={app.loan.loanAmount && `UGX ${Number(app.loan.loanAmount).toLocaleString()}`} />
        <ReviewRow label="Deposit Paid" value={app.loan.depositPaid && `UGX ${Number(app.loan.depositPaid).toLocaleString()}`} />
        <ReviewRow label="Repayment Plan" value={app.loan.repaymentPlan} />
        <ReviewRow label="Installment" value={app.loan.installmentAmount && `UGX ${Number(app.loan.installmentAmount).toLocaleString()}`} />
      </ReviewCard>

      <ReviewCard title="Documents & Guarantors">
        <ReviewRow label="Your documents attached" value={`${docsAttached(app.documents)} of 6`} />
        <ReviewRow label="Guarantor One" value={app.guarantorOne.fullName || "Not yet filled"} />
        <ReviewRow label="Guarantor One documents" value={`${docsAttached(app.guarantorOne.documents)} of 5`} />
        <ReviewRow label="Guarantor Two" value={app.guarantorTwo.fullName || "Not yet filled"} />
        <ReviewRow label="Guarantor Two documents" value={`${docsAttached(app.guarantorTwo.documents)} of 5`} />
      </ReviewCard>

      <div className="sm:col-span-2 rounded-xl bg-lilac-soft border border-lilac p-4 text-[13px] text-purple-deep">
        Please check every section above carefully. You can go back to any step using the &ldquo;Back&rdquo; button before submitting.
      </div>
    </div>
  );
}
