import { ApplicantInfo } from "@/types/kyc";
import { Field, inputClass, selectClass } from "@/components/kyc/FieldHelpers";

export default function StepPersonalInfo({
  value,
  onChange,
}: {
  value: ApplicantInfo;
  onChange: (v: ApplicantInfo) => void;
}) {
  function set<K extends keyof ApplicantInfo>(key: K, val: ApplicantInfo[K]) {
    onChange({ ...value, [key]: val });
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="Full Name" required>
        <input
          className={inputClass}
          value={value.fullName}
          onChange={(e) => set("fullName", e.target.value)}
          placeholder="As it appears on your National ID"
        />
      </Field>
      <Field label="Date of Birth" required>
        <input
          type="date"
          className={inputClass}
          value={value.dateOfBirth}
          onChange={(e) => set("dateOfBirth", e.target.value)}
        />
      </Field>
      <Field label="Gender" required>
        <select
          className={selectClass}
          value={value.gender}
          onChange={(e) => set("gender", e.target.value as ApplicantInfo["gender"])}
        >
          <option value="">Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </Field>
      <Field label="National ID Number" required>
        <input
          className={inputClass}
          value={value.nationalId}
          onChange={(e) => set("nationalId", e.target.value)}
          placeholder="CM/CF followed by 12 digits"
        />
      </Field>
      <Field label="Phone Number" required>
        <input
          className={inputClass}
          value={value.phone}
          onChange={(e) => set("phone", e.target.value)}
          placeholder="0700 000 000"
        />
      </Field>
      <Field label="Alternative Phone">
        <input
          className={inputClass}
          value={value.altPhone}
          onChange={(e) => set("altPhone", e.target.value)}
          placeholder="Optional"
        />
      </Field>
      <Field label="Email Address">
        <input
          type="email"
          className={inputClass}
          value={value.email}
          onChange={(e) => set("email", e.target.value)}
          placeholder="you@example.com"
        />
      </Field>
      <Field label="Marital Status">
        <select
          className={selectClass}
          value={value.maritalStatus}
          onChange={(e) => set("maritalStatus", e.target.value as ApplicantInfo["maritalStatus"])}
        >
          <option value="">Select status</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
          <option value="widowed">Widowed</option>
          <option value="divorced">Divorced</option>
        </select>
      </Field>
      <Field label="Occupation" required>
        <input
          className={inputClass}
          value={value.occupation}
          onChange={(e) => set("occupation", e.target.value)}
          placeholder="e.g. Boda Rider"
        />
      </Field>
      <Field label="Employer">
        <input
          className={inputClass}
          value={value.employer}
          onChange={(e) => set("employer", e.target.value)}
          placeholder="Self-employed / Company name"
        />
      </Field>
      <Field label="Monthly Income (UGX)" required>
        <input
          type="number"
          className={inputClass}
          value={value.monthlyIncome}
          onChange={(e) => set("monthlyIncome", e.target.value)}
          placeholder="e.g. 600000"
        />
      </Field>
    </div>
  );
}
