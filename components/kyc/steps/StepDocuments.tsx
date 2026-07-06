import { ApplicantDocs, ApplicantDocKey, UploadedDoc } from "@/types/kyc";
import FileDropzone from "@/components/kyc/FileDropzone";

const DOC_LABELS: Record<ApplicantDocKey, string> = {
  passportPhoto: "Passport Photo",
  idFront: "National ID — Front",
  idBack: "National ID — Back",
  chairmansLetter: "LC1 / Chairman's Letter",
  proofOfResidence: "Proof of Residence",
  signature: "Signature Upload",
};

export default function StepDocuments({
  value,
  onChange,
}: {
  value: ApplicantDocs;
  onChange: (v: ApplicantDocs) => void;
}) {
  function setDoc(key: ApplicantDocKey, doc: UploadedDoc) {
    onChange({ ...value, [key]: doc });
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {(Object.keys(DOC_LABELS) as ApplicantDocKey[]).map((key) => (
        <FileDropzone
          key={key}
          label={DOC_LABELS[key]}
          docKey={`applicant_${key}`}
          value={value[key]}
          onChange={(doc) => setDoc(key, doc)}
        />
      ))}
    </div>
  );
}
