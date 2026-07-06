import { GuarantorInfo, UploadedDoc } from "@/types/kyc";
import { Field, inputClass } from "@/components/kyc/FieldHelpers";
import FileDropzone from "@/components/kyc/FileDropzone";

const DOC_LABELS: Record<keyof GuarantorInfo["documents"], string> = {
  passportPhoto: "Passport Photo",
  idFront: "National ID — Front",
  idBack: "National ID — Back",
  chairmansLetter: "Chairman's Letter",
  signature: "Signature Upload",
};

export default function StepGuarantor({
  title,
  value,
  onChange,
  storageKeyPrefix,
}: {
  title: string;
  value: GuarantorInfo;
  onChange: (v: GuarantorInfo) => void;
  storageKeyPrefix: string;
}) {
  function set<K extends keyof GuarantorInfo>(key: K, val: GuarantorInfo[K]) {
    onChange({ ...value, [key]: val });
  }

  function setDoc(key: keyof GuarantorInfo["documents"], doc: UploadedDoc) {
    onChange({ ...value, documents: { ...value.documents, [key]: doc } });
  }

  return (
    <div>
      <h4 className="font-display font-semibold text-[17px] mb-4">{title}</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7">
        <Field label="Full Name" required>
          <input className={inputClass} value={value.fullName} onChange={(e) => set("fullName", e.target.value)} />
        </Field>
        <Field label="National ID Number" required>
          <input className={inputClass} value={value.nationalId} onChange={(e) => set("nationalId", e.target.value)} />
        </Field>
        <Field label="Phone Number" required>
          <input className={inputClass} value={value.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label="Occupation">
          <input className={inputClass} value={value.occupation} onChange={(e) => set("occupation", e.target.value)} />
        </Field>
        <Field label="Relationship to Applicant" required>
          <input
            className={inputClass}
            value={value.relationship}
            onChange={(e) => set("relationship", e.target.value)}
            placeholder="e.g. Brother, Employer, Neighbor"
          />
        </Field>
        <Field label="District">
          <input className={inputClass} value={value.district} onChange={(e) => set("district", e.target.value)} />
        </Field>
        <Field label="Village">
          <input className={inputClass} value={value.village} onChange={(e) => set("village", e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Address">
            <input className={inputClass} value={value.address} onChange={(e) => set("address", e.target.value)} />
          </Field>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {(Object.keys(DOC_LABELS) as (keyof GuarantorInfo["documents"])[]).map((key) => (
          <FileDropzone
            key={key}
            label={DOC_LABELS[key]}
            docKey={`${storageKeyPrefix}_${key}`}
            value={value.documents[key]}
            onChange={(doc) => setDoc(key, doc)}
          />
        ))}
      </div>
    </div>
  );
}
