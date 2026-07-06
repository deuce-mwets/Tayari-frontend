import { LoanDetails } from "@/types/kyc";
import { Motorcycle } from "@/types";
import { Field, inputClass, selectClass } from "@/components/kyc/FieldHelpers";

export default function StepLoanDetails({
  value,
  onChange,
  motorcycles,
}: {
  value: LoanDetails;
  onChange: (v: LoanDetails) => void;
  motorcycles: Motorcycle[];
}) {
  function set<K extends keyof LoanDetails>(key: K, val: LoanDetails[K]) {
    onChange({ ...value, [key]: val });
  }

  const selected = motorcycles.find((m) => m.id === value.motorcycleId);

  function selectMotorcycle(id: string) {
    const moto = motorcycles.find((m) => m.id === id);
    onChange({
      ...value,
      motorcycleId: id,
      loanAmount: moto ? String(moto.price) : value.loanAmount,
      depositPaid: moto ? String(moto.deposit) : value.depositPaid,
      installmentAmount:
        value.repaymentPlan === "monthly"
          ? moto
            ? String(moto.monthlyInstallment)
            : value.installmentAmount
          : moto
          ? String(moto.weeklyInstallment)
          : value.installmentAmount,
    });
  }

  function setPlan(plan: LoanDetails["repaymentPlan"]) {
    onChange({
      ...value,
      repaymentPlan: plan,
      installmentAmount: selected
        ? String(plan === "monthly" ? selected.monthlyInstallment : selected.weeklyInstallment)
        : value.installmentAmount,
    });
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div className="sm:col-span-2">
        <Field label="Motorcycle Selected" required>
          <select
            className={selectClass}
            value={value.motorcycleId}
            onChange={(e) => selectMotorcycle(e.target.value)}
          >
            <option value="">Select a motorcycle</option>
            {motorcycles.map((m) => (
              <option key={m.id} value={m.id}>
                {m.brand} {m.model} — {m.cc}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Loan Amount (UGX)" required>
        <input
          type="number"
          className={inputClass}
          value={value.loanAmount}
          onChange={(e) => set("loanAmount", e.target.value)}
        />
      </Field>
      <Field label="Deposit Paid (UGX)" required>
        <input
          type="number"
          className={inputClass}
          value={value.depositPaid}
          onChange={(e) => set("depositPaid", e.target.value)}
        />
      </Field>
      <Field label="Repayment Plan" required>
        <select
          className={selectClass}
          value={value.repaymentPlan}
          onChange={(e) => setPlan(e.target.value as LoanDetails["repaymentPlan"])}
        >
          <option value="">Select plan</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </Field>
      <Field label={`${value.repaymentPlan === "monthly" ? "Monthly" : "Weekly"} Installment (UGX)`}>
        <input
          type="number"
          className={inputClass}
          value={value.installmentAmount}
          onChange={(e) => set("installmentAmount", e.target.value)}
        />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Loan Officer">
          <input
            className={inputClass}
            value={value.loanOfficer}
            onChange={(e) => set("loanOfficer", e.target.value)}
            placeholder="Assigned automatically if left blank"
          />
        </Field>
      </div>
    </div>
  );
}
