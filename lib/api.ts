import { Motorcycle, Testimonial, CompanyStats, ContactFormPayload } from "@/types";
import { MOCK_MOTORCYCLES, MOCK_TESTIMONIALS, MOCK_STATS } from "@/lib/mock-data";

// Base URL of the backend API (Django REST Framework or Node/Express).
// Set NEXT_PUBLIC_API_URL in .env.local, e.g. http://localhost:8000/api
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

const DEFAULT_TIMEOUT_MS = 5000;

async function fetchWithTimeout(url: string, options: RequestInit = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Fetches the motorcycle catalog from the API.
 * Falls back to mock data if the backend is unreachable (e.g. during local
 * frontend-only development, before the Django/Node server is running).
 */
export async function getMotorcycles(): Promise<Motorcycle[]> {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/motorcycles/`);
    return data as Motorcycle[];
  } catch (err) {
    console.warn("[api] Falling back to mock motorcycle data:", (err as Error).message);
    return MOCK_MOTORCYCLES;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/testimonials/`);
    return data as Testimonial[];
  } catch (err) {
    console.warn("[api] Falling back to mock testimonial data:", (err as Error).message);
    return MOCK_TESTIMONIALS;
  }
}

export async function getCompanyStats(): Promise<CompanyStats> {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/stats/`);
    return data as CompanyStats;
  } catch (err) {
    console.warn("[api] Falling back to mock stats:", (err as Error).message);
    return MOCK_STATS;
  }
}

/**
 * Submits the public contact form.
 * Throws on failure so the ContactForm component can show an inline error
 * instead of silently pretending the message was sent.
 */
export async function submitContactForm(payload: ContactFormPayload): Promise<void> {
  await fetchWithTimeout(`${API_BASE_URL}/contact/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
