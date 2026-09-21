/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState } from 'react';
import { ClinicTenant, ClinicService, StaffDoctor, HealthPackage } from '@/lib/types';
import { generateThemeStyles } from '@/lib/theme-utils';
import { ClinicHeader } from '@/components/layout/ClinicHeader';
import { HeroSection } from '@/components/showcase/HeroSection';
import { EmergencyTriage } from '@/components/showcase/EmergencyTriage';
import { ServicesGrid } from '@/components/showcase/ServicesGrid';
import { HealthPackages } from '@/components/showcase/HealthPackages';
import { FacilitiesSection } from '@/components/showcase/FacilitiesSection';
import { DoctorCards } from '@/components/showcase/DoctorCards';
import { FaqSection } from '@/components/showcase/FaqSection';
import { ProductShowcase } from '@/components/showcase/ProductShowcase';
import { VaccineCalculator } from '@/components/showcase/VaccineCalculator';
import { VetAiAssistant } from '@/components/showcase/VetAiAssistant';
import { ClinicFooter } from '@/components/showcase/ClinicFooter';
import { BookingModal } from '@/components/showcase/BookingModal';
import { FloatingMobileBar } from '@/components/showcase/FloatingMobileBar';
import { PetBcsCalculator } from '@/components/showcase/PetBcsCalculator';
import { SurgeryPreOpGuide } from '@/components/showcase/SurgeryPreOpGuide';
import { PrescriptionRefillModal } from '@/components/showcase/PrescriptionRefillModal';
import { PetToxicityCalculator } from '@/components/showcase/PetToxicityCalculator';
import { PetTravelRabiesGuide } from '@/components/showcase/PetTravelRabiesGuide';
import { DentalHealthAssessment } from '@/components/showcase/DentalHealthAssessment';
import { SeniorPetQualityOfLife } from '@/components/showcase/SeniorPetQualityOfLife';
import { Star, MessageSquareQuote, Heart, Calendar } from 'lucide-react';

interface ClinicShowcaseProps {
  clinic: ClinicTenant;
}

export const ClinicShowcase: React.FC<ClinicShowcaseProps> = ({ clinic }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isRefillOpen, setIsRefillOpen] = useState(false);
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<StaffDoctor | null>(null);
  const [selectedPackageName, setSelectedPackageName] = useState<string | null>(null);

  const themeStyles = generateThemeStyles(clinic.theme);

  const handleOpenBooking = () => {
    setSelectedService(null);
    setSelectedDoctor(null);
    setSelectedPackageName(null);
    setIsBookingOpen(true);
  };

  const handleSelectService = (service: ClinicService) => {
    setSelectedService(service);
    setSelectedDoctor(null);
    setSelectedPackageName(null);
    setIsBookingOpen(true);
  };

  const handleSelectDoctor = (doctor: StaffDoctor) => {
    setSelectedDoctor(doctor);
    setSelectedService(null);
    setSelectedPackageName(null);
    setIsBookingOpen(true);
  };

  const handleSelectPackage = (pkg: HealthPackage) => {
    setSelectedPackageName(pkg.name);
    setSelectedService(null);
    setSelectedDoctor(null);
    setIsBookingOpen(true);
  };

  return (
    <div style={themeStyles} className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 pb-16 sm:pb-0">
      {/* Header */}
      <ClinicHeader 
        clinic={clinic} 
        onOpenBooking={handleOpenBooking} 
        onOpenRefill={() => setIsRefillOpen(true)}
        lang={lang}
        onToggleLang={() => setLang(lang === 'tr' ? 'en' : 'tr')}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection clinic={clinic} onOpenBooking={handleOpenBooking} />

        {/* Emergency Triage & Symptom Checker */}
        <EmergencyTriage clinic={clinic} />

        {/* Emergency Chocolate & Household Toxicity Calculator */}
        <PetToxicityCalculator tenant={clinic} lang={lang} />

        {/* Pet Age & Vaccine Schedule Calculator */}
        <VaccineCalculator clinic={clinic} onOpenBooking={handleOpenBooking} />

        {/* International Travel & Rabies Titer (FAVN) Protocol */}
        <PetTravelRabiesGuide tenant={clinic} lang={lang} />

        {/* Body Condition Score (BCS) & Daily Calorie Calculator */}
        <PetBcsCalculator tenant={clinic} lang={lang} />

        {/* Oral & Periodontal Disease Assessment */}
        <DentalHealthAssessment tenant={clinic} onOpenBooking={handleOpenBooking} lang={lang} />

        {/* Surgical Pre-Op & Anesthesia Guide */}
        <SurgeryPreOpGuide tenant={clinic} lang={lang} />

        {/* Services Grid with Category Filter */}
        <ServicesGrid clinic={clinic} onSelectService={handleSelectService} />

        {/* Clinic Prescription Diets & Pharmacy Showcase */}
        <ProductShowcase clinic={clinic} />

        {/* Health Care Packages */}
        <HealthPackages clinic={clinic} onSelectPackage={handleSelectPackage} />

        {/* Senior Pet Quality of Life (HHHHHMM Palliative Scale) */}
        <SeniorPetQualityOfLife tenant={clinic} lang={lang} />

        {/* Clinic Facilities & Equipment Tour */}
        <FacilitiesSection clinic={clinic} />

        {/* Doctor & Medical Staff */}
        <DoctorCards clinic={clinic} onSelectDoctor={handleSelectDoctor} />

        {/* Patient Reviews Section */}
        {clinic.reviews && clinic.reviews.length > 0 && (
          <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 shadow-sm">
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>Hasta & Sahip Yorumları</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  Bizi Tercih Eden Patili Ailelerin Deneyimleri
                </h2>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-extrabold text-slate-900 text-sm">{clinic.ratingAverage} Ortalama Memnuniyet</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clinic.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-7 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400 font-medium">{rev.date}</span>
                      </div>
                      <p className="text-sm text-slate-700 italic leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs">
                      <span className="font-bold text-slate-900">{rev.author}</span>
                      <span className="font-semibold text-slate-500 flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                        {rev.petName}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs Section */}
        <FaqSection clinic={clinic} />

        {/* High Conversion Bottom Banner */}
        <section className="py-20 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Dostunuz İçin En İyi Bakımı Planlayın
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {clinic.name} ailesi olarak koruyucu hekimlikten ileri cerrahiye her an yanınızdayız. 
              Online randevunuzu şimdi oluşturun veya WhatsApp üzerinden hekimimize danışın.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleOpenBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-base text-white shadow-2xl hover:opacity-95 active:scale-95 transition"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                Hemen Randevu Oluştur
              </button>
              <a
                href={`https://wa.me/${clinic.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-base text-slate-900 bg-white hover:bg-slate-100 shadow-xl transition"
              >
                WhatsApp İletişim Hattı
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <ClinicFooter clinic={clinic} />

      {/* Sticky Mobile Bar for Conversion */}
      <FloatingMobileBar clinic={clinic} onOpenBooking={handleOpenBooking} />

      {/* 24/7 AI Triage Assistant Widget */}
      <VetAiAssistant clinic={clinic} />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        clinic={clinic}
        preselectedService={selectedService}
        preselectedDoctor={selectedDoctor}
        preselectedPackageName={selectedPackageName}
      />

      {/* Prescription Refill Modal */}
      <PrescriptionRefillModal
        tenant={clinic}
        isOpen={isRefillOpen}
        onClose={() => setIsRefillOpen(false)}
        lang={lang}
      />
    </div>
  );
};
