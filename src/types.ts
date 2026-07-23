export interface ServiceFeature {
  title: string;
  description: string;
  points: string[];
}

export interface SolutionTier {
  id: string;
  name: string;
  badge: string;
  contractTerm: string;
  description: string;
  recommendedFor: string;
  features: string[];
  popular?: boolean;
}

export interface SectorDetail {
  id: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  whyUs: string[];
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export interface Partner {
  name: string;
  description: string;
  collaboration: string;
}

export interface QuoteRequest {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  fleetSize: string;
  solutions: string[];
  message: string;
}
