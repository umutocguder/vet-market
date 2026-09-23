/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import { ClinicTenant, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { Star, ShieldCheck, HeartPulse, Sparkles, PhoneCall, Calendar, Activity, CheckCircle2 } from 'lucide-react';
import { LiveStatusWidget } from './LiveStatusWidget';

interface HeroSectionProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
  lang?: SupportedLocale;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ clinic, onOpenBooking, lang = 'tr' }) => {
  const t = getTranslation(lang);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-slate-50/60 to-slate-100/50">
      
      {/* Background glow circle */}
      <div 
        className="absolute top-1/4 -right-20 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: clinic.theme.primaryColor }}
      />
      <div 
        className="absolute bottom-10 -left-20 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: clinic.theme.secondaryColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Status & Region Badge */}
            <div className="space-y-3">
              <LiveStatusWidget clinic={clinic} lang={lang} />
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              {clinic.tagline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {clinic.description}
            </p>

            {/* Quick feature tags */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200/90 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.hero.surgeryBadge}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200/90 shadow-sm">
                <HeartPulse className="w-4 h-4 text-rose-500" />
                <span>{t.hero.intensiveCareBadge}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200/90 shadow-sm">
                <Activity className="w-4 h-4 text-sky-600" />
                <span>{t.hero.labBadge}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-base font-black text-white shadow-xl hover:shadow-2xl transition hover:opacity-95 active:scale-95"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                <Calendar className="w-5 h-5" />
                <span>{t.hero.bookConsultation}</span>
              </button>

              <a
                href={`tel:${clinic.emergencyAvailable247 ? clinic.emergencyPhone : clinic.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-base font-bold text-slate-800 bg-white border border-slate-200/90 shadow-sm hover:bg-slate-50 transition"
              >
                <PhoneCall className="w-5 h-5 text-rose-600" />
                <span>{t.hero.callEmergency}: {clinic.emergencyPhone}</span>
              </a>
            </div>

            {/* Quick symptom pills */}
            <div className="pt-2 flex items-center gap-2 flex-wrap text-xs text-slate-500">
              <span className="font-bold text-slate-700">{lang === 'tr' ? 'Hızlı İşlemler:' : 'Quick Actions:'}</span>
              <button onClick={onOpenBooking} className="px-2.5 py-1 rounded-lg bg-slate-200/60 hover:bg-slate-200 text-slate-700 font-semibold transition">
                {lang === 'tr' ? 'Aşı Randevusu' : 'Vaccine Booking'}
              </button>
              <button onClick={onOpenBooking} className="px-2.5 py-1 rounded-lg bg-slate-200/60 hover:bg-slate-200 text-slate-700 font-semibold transition">
                {lang === 'tr' ? 'Kısırlaştırma' : 'Spay / Neuter'}
              </button>
              <button onClick={onOpenBooking} className="px-2.5 py-1 rounded-lg bg-slate-200/60 hover:bg-slate-200 text-slate-700 font-semibold transition">
                {lang === 'tr' ? 'Diş Taşı Temizliği' : 'Dental Scaling'}
              </button>
              <a href="#packages" className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold transition">
                {lang === 'tr' ? 'Sağlık Paketleri →' : 'Health Plans →'}
              </a>
            </div>

            {/* Trust Proof */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200/80">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium">
                <strong className="text-slate-900 font-bold">{clinic.ratingAverage} / 5.0</strong> — {clinic.reviewsCount} {lang === 'tr' ? 'Google onaylı hasta yorumu' : 'verified reviews from pet parents'}
              </div>
            </div>

          </div>

          {/* Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Soft Ambient Card Glow */}
              <div 
                className="absolute -inset-2 rounded-3xl opacity-25 blur-2xl"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              />
              
              <div className="relative rounded-3xl overflow-hidden border border-white/80 bg-white shadow-2xl">
                <div className="relative h-80 sm:h-96 w-full">
                  <img
                    src={clinic.heroImageUrl || "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=800"}
                    alt={clinic.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Floating badge inside image with gentle float motion */}
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1 animate-float-gentle">
                    <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider bg-emerald-500 text-white px-2.5 py-0.5 rounded-full shadow-md">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{clinic.stats?.satisfiedPatients || '8,000+'} {lang === 'tr' ? 'Mutlu Hasta' : 'Happy Patients'}</span>
                    </span>
                    <p className="text-base font-bold text-white leading-tight">
                      {lang === 'tr' ? 'Sevgi, Şefkat ve Yüksek Tıbbi Teknoloji' : 'Love, Compassion & State-of-the-Art Veterinary Care'}
                    </p>
                  </div>
                </div>

                {/* Floating highlight details */}
                <div className="p-5 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        {lang === 'tr' ? 'Hekim Kadrosu' : 'Veterinary Staff'}
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {clinic.doctors.length} {lang === 'tr' ? 'Uzman Hekim' : 'Doctors & Specialists'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        {lang === 'tr' ? 'Müdahale Süresi' : 'Response Time'}
                      </p>
                      <p className="text-sm font-bold text-emerald-700">
                        {clinic.stats?.emergencyResponseMinutes || '4 Dk'}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 border-t border-slate-100 pt-2.5 flex items-center justify-between">
                    <span className="truncate max-w-[280px]">📍 {clinic.address}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
