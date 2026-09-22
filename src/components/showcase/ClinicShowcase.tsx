/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { ClinicTenant, ClinicService, StaffDoctor, HealthPackage, SupportedLocale } from '@/lib/types';
import { generateThemeStyles } from '@/lib/theme-utils';
import { getTranslation } from '@/lib/i18n';
import { detectClientLocale, saveLocalePreference } from '@/lib/locale-detector';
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
import { Star, MessageSquareQuote, Heart, Globe, X } from 'lucide-react';

interface ClinicShowcaseProps {
  clinic: ClinicTenant;
  initialLocale?: SupportedLocale;
}

export const ClinicShowcase: React.FC<ClinicShowcaseProps> = ({ clinic, initialLocale = 'tr' }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isRefillOpen, setIsRefillOpen] = useState(false);
  const [lang, setLang] = useState<SupportedLocale>(initialLocale);
  const [showGeoNotice, setShowGeoNotice] = useState(false);
  const [geoNoticeText, setGeoNoticeText] = useState('');
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<StaffDoctor | null>(null);
  const [selectedPackageName, setSelectedPackageName] = useState<string | null>(null);

  const t = getTranslation(lang);
  const themeStyles = generateThemeStyles(clinic.theme);

  // Client-side detection waterfall on mount
  useEffect(() => {
    const result = detectClientLocale(initialLocale);
    setLang(result.locale);

    if (result.isAutoDetected) {
      if (result.locale === 'en') {
        setGeoNoticeText('🇬🇧 Language automatically set to English based on your location.');
      } else {
        setGeoNoticeText('🇹🇷 Konumunuza göre Türkçe seçildi.');
      }
      setShowGeoNotice(true);
      // Auto-dismiss after 6 seconds
      const timer = setTimeout(() => setShowGeoNotice(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [initialLocale]);

  const handleToggleLang = () => {
    const nextLang: SupportedLocale = lang === 'tr' ? 'en' : 'tr';
    setLang(nextLang);
    saveLocalePreference(nextLang);
    setShowGeoNotice(false);
  };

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
    <div style={themeStyles} className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 pb-16 sm:pb-0 relative">
      {/* Geolocation Notice Toast */}
      {showGeoNotice && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-slate-900/95 backdrop-blur-md text-white text-xs px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-3">
            <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{geoNoticeText}</span>
            <button
              onClick={handleToggleLang}
              className="font-bold underline text-emerald-300 hover:text-emerald-200 transition text-[11px] shrink-0"
            >
              {lang === 'tr' ? 'Switch to EN' : "Türkçe'ye Geç"}
            </button>
            <button
              onClick={() => setShowGeoNotice(false)}
              className="text-slate-400 hover:text-white transition p-0.5 ml-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <ClinicHeader 
        clinic={clinic} 
        onOpenBooking={handleOpenBooking} 
        onOpenRefill={() => setIsRefillOpen(true)}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection clinic={clinic} onOpenBooking={handleOpenBooking} lang={lang} />

        {/* Emergency Triage & Symptom Checker */}
        <EmergencyTriage clinic={clinic} lang={lang} />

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
        <ServicesGrid clinic={clinic} onSelectService={handleSelectService} lang={lang} />

        {/* Clinic Prescription Diets & Pharmacy Showcase */}
        <ProductShowcase clinic={clinic} lang={lang} />

        {/* Health Care Packages */}
        <HealthPackages clinic={clinic} onSelectPackage={handleSelectPackage} lang={lang} />

        {/* Senior Pet Quality of Life (HHHHHMM Palliative Scale) */}
        <SeniorPetQualityOfLife tenant={clinic} lang={lang} />

        {/* Clinic Facilities & Equipment Tour */}
        <FacilitiesSection clinic={clinic} lang={lang} />

        {/* Doctor & Medical Staff */}
        <DoctorCards clinic={clinic} onSelectDoctor={handleSelectDoctor} lang={lang} />

        {/* Patient Reviews Section */}
        {clinic.reviews && clinic.reviews.length > 0 && (
          <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 shadow-sm">
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>{t.reviews.badge}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {t.reviews.title}
                </h2>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-extrabold text-slate-900 text-sm">
                    {clinic.ratingAverage} {t.reviews.averageSatisfaction}
                  </span>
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
        <FaqSection clinic={clinic} lang={lang} />

        {/* High Conversion Bottom Banner */}
        <section className="py-20 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              {t.bottomBanner.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {clinic.name} {t.bottomBanner.desc}
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleOpenBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-base text-white shadow-2xl hover:opacity-95 active:scale-95 transition"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                {t.bottomBanner.bookBtn}
              </button>
              <a
                href={`https://wa.me/${clinic.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-base text-slate-900 bg-white hover:bg-slate-100 shadow-xl transition"
              >
                {t.bottomBanner.whatsappBtn}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <ClinicFooter clinic={clinic} lang={lang} />

      {/* Sticky Mobile Bar for Conversion */}
      <FloatingMobileBar clinic={clinic} onOpenBooking={handleOpenBooking} lang={lang} />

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
        lang={lang}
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
