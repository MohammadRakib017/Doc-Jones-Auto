export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  priceEstimateRange: string;
  symptoms: string[];
  faq: { question: string; answer: string };
}

export interface WhyChooseUsFeature {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  serviceReceived: string;
  isVerified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Booking {
  name: string;
  phone: string;
  email: string;
  vehicleMakeModel: string;
  serviceNeeded: string;
  preferredDate: string;
  preferredTimeSlot: string;
  message?: string;
}
