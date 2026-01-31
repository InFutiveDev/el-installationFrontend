/**
 * TypeScript interfaces and types for the electrical services website.
 */

export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string; // Lucide icon name or component reference
  category: 'emergency' | 'installation' | 'green-energy' | 'maintenance';
  benefits: string[];
  features: string[];
  imageUrl: string;
  priceInfo?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  serviceType: string;
  message: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  orgNumber: string;
  address: {
    street: string;
    zipCode: string;
    city: string;
  };
  phone: string;
  emergencyPhone: string;
  email: string;
  openingHours: {
    weekdays: string;
    weekends: string;
    emergency: string;
  };
  socials: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface ServiceArea {
  name: string;
  description: string;
  popularLocations: string[];
}