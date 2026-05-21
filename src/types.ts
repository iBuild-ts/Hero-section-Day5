/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  title: string;
  tagline: string;
  location: string;
  architect: string;
  price: string;
  year: number;
  stats: {
    sqft: string;
    bedrooms: number;
    bathrooms: number;
    facadeType: string;
  };
  description: string;
  highlights: string[];
}

export type TimeOfDay = "dawn" | "day" | "goldenHour" | "dusk" | "night";

export interface SkyControl {
  timeOfDay: TimeOfDay;
  cloudOpacity: number;
  fallSpeed: number; // in seconds
  autoRotate: boolean;
  activePropertyId: string;
}

export interface ConsultationRequest {
  fullName: string;
  email: string;
  phone: string;
  preferredProperty: string;
  investmentTier: string;
  specialRequests: string;
  newsletterOptIn: boolean;
}
