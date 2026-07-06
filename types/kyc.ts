export interface ApplicantInfo {
  fullName: string;
  dateOfBirth: string;
  gender: "male" | "female" | "";
  nationalId: string;
  phone: string;
  altPhone: string;
  email: string;
  occupation: string;
  employer: string;
  monthlyIncome: string;
  maritalStatus: "single" | "married" | "widowed" | "divorced" | "";
}

export interface ResidenceDetails {
  district: string;
  cityTown: string;
  parish: string;
  village: string;
  physicalAddress: string;
  gpsLat: string;
  gpsLng: string;
  yearsAtAddress: string;
}

export interface LoanDetails {
  motorcycleId: string;
  loanAmount: string;
  depositPaid: string;
  repaymentPlan: "weekly" | "monthly" | "";
  installmentAmount: string;
  loanOfficer: string;
}

export interface UploadedDoc {
  file: File | null;
  status: "empty" | "uploading" | "done" | "error";
  progress: number;
}

export type ApplicantDocKey =
  | "passportPhoto"
  | "idFront"
  | "idBack"
  | "chairmansLetter"
  | "proofOfResidence"
  | "signature";

export type ApplicantDocs = Record<ApplicantDocKey, UploadedDoc>;

export interface GuarantorInfo {
  fullName: string;
  nationalId: string;
  phone: string;
  occupation: string;
  relationship: string;
  address: string;
  district: string;
  village: string;
  documents: {
    passportPhoto: UploadedDoc;
    idFront: UploadedDoc;
    idBack: UploadedDoc;
    chairmansLetter: UploadedDoc;
    signature: UploadedDoc;
  };
}

export interface Declaration {
  infoIsTrue: boolean;
  agreeCreditCheck: boolean;
  authorizeProcessing: boolean;
  signatureDataUrl: string | null;
}

export interface KYCApplication {
  applicant: ApplicantInfo;
  residence: ResidenceDetails;
  loan: LoanDetails;
  documents: ApplicantDocs;
  guarantorOne: GuarantorInfo;
  guarantorTwo: GuarantorInfo;
  declaration: Declaration;
}

export const EMPTY_DOC: UploadedDoc = { file: null, status: "empty", progress: 0 };

export function createEmptyGuarantor(): GuarantorInfo {
  return {
    fullName: "",
    nationalId: "",
    phone: "",
    occupation: "",
    relationship: "",
    address: "",
    district: "",
    village: "",
    documents: {
      passportPhoto: { ...EMPTY_DOC },
      idFront: { ...EMPTY_DOC },
      idBack: { ...EMPTY_DOC },
      chairmansLetter: { ...EMPTY_DOC },
      signature: { ...EMPTY_DOC },
    },
  };
}

export function createEmptyApplication(): KYCApplication {
  return {
    applicant: {
      fullName: "",
      dateOfBirth: "",
      gender: "",
      nationalId: "",
      phone: "",
      altPhone: "",
      email: "",
      occupation: "",
      employer: "",
      monthlyIncome: "",
      maritalStatus: "",
    },
    residence: {
      district: "",
      cityTown: "",
      parish: "",
      village: "",
      physicalAddress: "",
      gpsLat: "",
      gpsLng: "",
      yearsAtAddress: "",
    },
    loan: {
      motorcycleId: "",
      loanAmount: "",
      depositPaid: "",
      repaymentPlan: "",
      installmentAmount: "",
      loanOfficer: "",
    },
    documents: {
      passportPhoto: { ...EMPTY_DOC },
      idFront: { ...EMPTY_DOC },
      idBack: { ...EMPTY_DOC },
      chairmansLetter: { ...EMPTY_DOC },
      proofOfResidence: { ...EMPTY_DOC },
      signature: { ...EMPTY_DOC },
    },
    guarantorOne: createEmptyGuarantor(),
    guarantorTwo: createEmptyGuarantor(),
    declaration: {
      infoIsTrue: false,
      agreeCreditCheck: false,
      authorizeProcessing: false,
      signatureDataUrl: null,
    },
  };
}

export const STEP_LABELS = [
  "Personal Information",
  "Residence Details",
  "Employment & Loan",
  "Documents",
  "Guarantor One",
  "Guarantor Two",
  "Review",
  "Declaration & Submit",
] as const;
