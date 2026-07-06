import { Motorcycle, Testimonial, CompanyStats } from "@/types";

// Fallback data used when the Django/Node API is unreachable or not yet running.
// Mirrors the "graceful fallback" pattern used on the RIEF frontend so the
// site never shows a broken page during local development or an API outage.

export const MOCK_MOTORCYCLES: Motorcycle[] = [
  { id: "1", brand: "Bajaj", model: "Boxer BM150", cc: "150cc", price: 3900000, deposit: 500000, weeklyInstallment: 55000, monthlyInstallment: 230000, inStock: true },
  { id: "2", brand: "TVS", model: "HLX 125", cc: "125cc", price: 3500000, deposit: 450000, weeklyInstallment: 49000, monthlyInstallment: 205000, inStock: true },
  { id: "3", brand: "Haojue", model: "DK150 Base", cc: "150cc", price: 3750000, deposit: 480000, weeklyInstallment: 52000, monthlyInstallment: 218000, inStock: true },
  { id: "4", brand: "Yamaha", model: "Crux S", cc: "110cc", price: 4100000, deposit: 550000, weeklyInstallment: 58000, monthlyInstallment: 242000, inStock: true },
  { id: "5", brand: "Honda", model: "Ace CB125", cc: "125cc", price: 4300000, deposit: 580000, weeklyInstallment: 61000, monthlyInstallment: 255000, inStock: true },
  { id: "6", brand: "Bajaj", model: "Boxer X150", cc: "150cc", price: 4050000, deposit: 520000, weeklyInstallment: 57000, monthlyInstallment: 238000, inStock: true },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  { id: "1", quote: "I applied on a Monday and I was riding my own Bajaj Boxer by Friday. The weekly payment fits exactly what I earn.", name: "Ronald Ssebunya", role: "Boda Rider, Kampala" },
  { id: "2", quote: "The field officer came to my village, verified everything, and explained every fee before I signed anything.", name: "Sarah Nakato", role: "Boda Rider, Mukono" },
  { id: "3", quote: "Two years financing my TVS through Tayari and I never once felt confused about what I owed.", name: "Ibrahim Wasswa", role: "Boda Rider, Jinja" },
];

export const MOCK_STATS: CompanyStats = {
  motorcyclesFinanced: 4820,
  happyClients: 4310,
  branches: 12,
  loanSuccessRate: 96,
};
