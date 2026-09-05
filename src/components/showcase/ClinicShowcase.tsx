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
import { ClinicTenant, ClinicService, StaffDoctor } from '@/lib/types';
import { generateThemeStyles } from '@/lib/theme-utils';
import { ClinicHeader } from '@/components/layout/ClinicHeader';
import { HeroSection } from '@/components/showcase/HeroSection';
import { ServicesGrid } from '@/components/showcase/ServicesGrid';
import { DoctorCards } from '@/components/showcase/DoctorCards';
import { ClinicFooter } from '@/components/showcase/ClinicFooter';
import { BookingModal } from '@/components/showcase/BookingModal';
import { Star, MessageSquareQuote, ShieldCheck, Heart } from 'lucide-react';

interface ClinicShowcaseProps {
  clinic: ClinicTenant;
}

export const ClinicShowcase: React.FC<ClinicShowcaseProps> = ({ clinic }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<StaffDoctor | null>(null);

  const themeStyles = generateThemeStyles(clinic.theme);

  const handleOpenBooking = () => {
    setSelectedService(null);
    setSelectedDoctor(null);
    setIsBookingOpen(true);
  };

  const handleSelectService = (service: ClinicService) => {
    setSelectedService(service);
    setSelectedDoctor(null);
    setIsBookingOpen(true);
  };

  const handleSelectDoctor = (doctor: StaffDoctor) => {
    setSelectedDoctor(doctor);
    setSelectedService(null);
    setIsBookingOpen(true);
  };

  return (
    <div style={themeStyles} className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <ClinicHeader clinic={clinic} onOpenBooking={handleOpenBooking} />

      {/* Main Showcase */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection clinic={clinic} onOpenBooking={handleOpenBooking} />

        {/* Services Grid */}
        <ServicesGrid clinic={clinic} onSelectService={handleSelectService} />

        {/* Doctor Cards */}
        <DoctorCards clinic={clinic} onSelectDoctor={handleSelectDoctor} />

        {/* Reviews Section */}
        {clinic.reviews && clinic.reviews.length > 0 && (
          <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100">
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>Hasta & Sahip Yorumları</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Bizi Tercih Eden Patili Dostlarımızın Aileleri
                </h2>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-slate-900 text-sm">{clinic.ratingAverage} Ortalama Puan</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clinic.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400">{rev.date}</span>
                      </div>
                      <p className="text-sm text-slate-700 italic leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs">
                      <span className="font-bold text-slate-900">{rev.author}</span>
                      <span className="font-medium text-slate-500 flex items-center gap-1">
                        <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                        {rev.petName}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Dostunuz İçin En İyisini Mi Arıyorsunuz?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              {clinic.name} olarak koruyucu hekimlikten acil cerrahiye kadar her an yanınızdayız. Şimdi online randevu oluşturun veya WhatsApp’tan yazın.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleOpenBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-base text-white shadow-xl hover:opacity-90 active:scale-95 transition"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                Hemen Randevu Oluştur
              </button>
              <a
                href={`https://wa.me/${clinic.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base text-slate-900 bg-white hover:bg-slate-100 shadow-md transition"
              >
                WhatsApp İletişim Hattı
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <ClinicFooter clinic={clinic} />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        clinic={clinic}
        preselectedService={selectedService}
        preselectedDoctor={selectedDoctor}
      />
    </div>
  );
};
