export interface Motorcycle {
  id: string;
  brand: string;
  model: string;
  cc: string;
  price: number;
  deposit: number;
  weeklyInstallment: number;
  monthlyInstallment: number;
  imageUrl?: string;
  inStock: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface CompanyStats {
  motorcyclesFinanced: number;
  happyClients: number;
  branches: number;
  loanSuccessRate: number;
}

export interface ContactFormPayload {
  fullName: string;
  phone: string;
  email?: string;
  message?: string;
}
