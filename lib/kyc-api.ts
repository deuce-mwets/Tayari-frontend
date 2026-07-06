import { KYCApplication } from "@/types/kyc";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

/**
 * Uploads a single document to the backend. Reports progress via onProgress
 * so the dropzone UI can show a live progress bar (per the brief's
 * "show upload progress bars" requirement).
 *
 * Uses XMLHttpRequest instead of fetch because fetch has no native upload
 * progress event.
 */
export function uploadDocument(
  file: File,
  docKey: string,
  onProgress: (pct: number) => void
): Promise<{ url: string }> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("doc_key", docKey);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_BASE_URL}/documents/upload/`);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          resolve({ url: "" });
        }
      } else {
        reject(new Error(`Upload failed: ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(formData);
  });
}

/**
 * Submits the full application as multipart/form-data (files + JSON fields
 * combined) so it works whether the backend is Django REST Framework or
 * Node/Express. Adjust field names to match your serializer if needed.
 */
export async function submitApplication(app: KYCApplication): Promise<{ id: string }> {
  const formData = new FormData();

  formData.append("applicant", JSON.stringify(app.applicant));
  formData.append("residence", JSON.stringify(app.residence));
  formData.append("loan", JSON.stringify(app.loan));
  formData.append("declaration", JSON.stringify({
    infoIsTrue: app.declaration.infoIsTrue,
    agreeCreditCheck: app.declaration.agreeCreditCheck,
    authorizeProcessing: app.declaration.authorizeProcessing,
  }));
  formData.append("guarantorOne", JSON.stringify({ ...app.guarantorOne, documents: undefined }));
  formData.append("guarantorTwo", JSON.stringify({ ...app.guarantorTwo, documents: undefined }));

  if (app.declaration.signatureDataUrl) {
    formData.append("signatureDataUrl", app.declaration.signatureDataUrl);
  }

  Object.entries(app.documents).forEach(([key, doc]) => {
    if (doc.file) formData.append(`document_${key}`, doc.file);
  });
  Object.entries(app.guarantorOne.documents).forEach(([key, doc]) => {
    if (doc.file) formData.append(`guarantor1_${key}`, doc.file);
  });
  Object.entries(app.guarantorTwo.documents).forEach(([key, doc]) => {
    if (doc.file) formData.append(`guarantor2_${key}`, doc.file);
  });

  const res = await fetch(`${API_BASE_URL}/applications/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Application submission failed: ${res.status}`);
  }
  return res.json();
}
