/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

export interface ClinicTheme {
  primaryColor: string;
  primaryHoverColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  borderRadius: string;
}

export interface ClinicService {
  id: string;
  title: string;
  description: string;
  iconName: 'vaccine' | 'stethoscope' | 'scalpel' | 'teeth' | 'bone' | 'heart' | 'microscope' | 'sparkles';
  durationMinutes: number;
  category: 'routine' | 'surgery' | 'dental' | 'laboratory' | 'grooming';
}

export interface StaffDoctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  photoUrl: string;
  diplomaNo: string;
}

export interface ClinicReview {
  id: string;
  author: string;
  petName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ClinicTenant {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logoUrl?: string;
  heroImageUrl?: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  emergencyPhone: string;
  whatsappNumber: string;
  email: string;
  workingHoursWeekdays: string;
  workingHoursWeekend: string;
  emergencyAvailable247: boolean;
  theme: ClinicTheme;
  services: ClinicService[];
  doctors: StaffDoctor[];
  reviews: ClinicReview[];
  ratingAverage: number;
  reviewsCount: number;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    googleMaps?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export type PetType = 'dog' | 'cat' | 'bird' | 'exotic' | 'other';

export interface AppointmentRequest {
  id: string;
  tenantId: string;
  tenantSlug: string;
  petName: string;
  petType: PetType;
  ownerName: string;
  ownerPhone: string;
  serviceId: string;
  doctorId?: string;
  preferredDate: string;
  preferredTimeSlot: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}
