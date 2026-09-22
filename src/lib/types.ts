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

export interface ClinicFacility {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  badge: string;
}

export interface HealthPackage {
  id: string;
  name: string;
  targetAudience: string;
  badge?: string;
  isPopular?: boolean;
  features: string[];
}

export interface ClinicFaq {
  id: string;
  question: string;
  answer: string;
  category: 'appointment' | 'surgery' | 'emergency' | 'vaccine' | 'routine';
}

export interface TriageSymptom {
  id: string;
  title: string;
  severity: 'high' | 'critical' | 'moderate';
  guidance: string;
  immediateAction: string;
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
  facilities?: ClinicFacility[];
  healthPackages?: HealthPackage[];
  faqs?: ClinicFaq[];
  triageSymptoms?: TriageSymptom[];
  stats?: {
    satisfiedPatients?: string;
    surgeryCount?: string;
    experienceYears?: string;
    emergencyResponseMinutes?: string;
  };
  ratingAverage: number;
  reviewsCount: number;
  products?: ClinicProduct[];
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

export interface VaccineRecord {
  id: string;
  name: string;
  administeredDate: string;
  nextDueDate: string;
  batchNumber: string;
  veterinarianName: string;
  status: 'completed' | 'due_soon' | 'overdue';
}

export interface PetPassport {
  id: string;
  tenantSlug: string;
  petName: string;
  petType: PetType;
  breed: string;
  chipNumber: string;
  birthDate: string;
  gender: 'male' | 'female';
  isNeutered: boolean;
  photoUrl: string;
  bloodType?: string;
  weightKg: number;
  ownerName: string;
  ownerPhone: string;
  ownerAddress: string;
  vaccinations: VaccineRecord[];
  medicalAlerts: string[];
  issuedAt: string;
}

export type ProductCategory = 'prescription_diet' | 'supplement' | 'parasite_care' | 'parasite_control' | 'hygiene';

export interface ClinicProduct {
  id: string;
  tenantSlug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  description: string;
  targetCondition: string;
  imageUrl: string;
  isPrescriptionOnly: boolean;
  packageSize: string;
  inStock: boolean;
}

export type LabBiomarkerCategory = 'hemogram' | 'biochemistry' | 'urinalysis' | 'electrolytes';
export type LabBiomarkerStatus = 'normal' | 'low' | 'high' | 'critical';

export interface LabBiomarker {
  id: string;
  name: string;
  code: string;
  category: LabBiomarkerCategory;
  value: number;
  unit: string;
  minRange: number;
  maxRange: number;
  status: LabBiomarkerStatus;
  interpretation?: string;
}

export interface LabTestResult {
  id: string;
  tenantSlug: string;
  passportId?: string;
  petName: string;
  petType: PetType;
  ownerName: string;
  ownerPhone?: string;
  testDate: string;
  veterinarianName: string;
  testType: string;
  biomarkers: LabBiomarker[];
  diagnosticSummary: string;
  clinicalAdvice: string;
  status: 'completed' | 'processing' | 'reviewed';
  createdAt: string;
}

export interface PrescriptionRefillRequest {
  id: string;
  tenantSlug: string;
  petName: string;
  ownerName: string;
  ownerPhone: string;
  passportId?: string;
  medicationName: string;
  quantity: string;
  deliveryOption: 'clinic_pickup' | 'home_delivery';
  notes?: string;
  status: 'pending' | 'approved' | 'ready' | 'completed';
  createdAt: string;
}

export interface LostPetAlert {
  id: string;
  passportId: string;
  tenantSlug: string;
  petName: string;
  finderName: string;
  finderPhone: string;
  latitude?: number;
  longitude?: number;
  locationAddress?: string;
  message?: string;
  reportedAt: string;
  status: 'active' | 'reunited';
}

export type SupportedLocale = 'tr' | 'en';

export type HospitalizedPatientStatus = 'recovering' | 'stable' | 'under_observation' | 'ready_for_discharge';

export interface HospitalizedVitalLog {
  id: string;
  recordedAt: string;
  temperatureC: number;
  heartRateBpm: number;
  respirationRate: number;
  spo2Percent: number;
  bloodPressure?: string;
  nurseName: string;
}

export interface HospitalizedNurseNote {
  id: string;
  recordedAt: string;
  note: string;
  author: string;
  category: 'vitals' | 'nutrition' | 'medication' | 'general';
}

export interface HospitalizedPatient {
  id: string;
  tenantSlug: string;
  passportId?: string;
  petName: string;
  petType: PetType;
  breed: string;
  ownerName: string;
  ownerPhone: string;
  admissionDate: string;
  estimatedDischargeDate?: string;
  diagnosis: string;
  attendingVeterinarian: string;
  cageNumber: string;
  status: HospitalizedPatientStatus;
  vitals: HospitalizedVitalLog[];
  notes: HospitalizedNurseNote[];
  visitingHours: string;
}

export type ChocolateType = 'white' | 'milk' | 'dark' | 'cocoa_powder';
export type ToxicityRiskLevel = 'safe' | 'mild' | 'moderate' | 'severe' | 'fatal';

export interface ChocolateToxicityResult {
  theobromineMgPerKg: number;
  riskLevel: ToxicityRiskLevel;
  message: string;
  immediateAction: string;
}



