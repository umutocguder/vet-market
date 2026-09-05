/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import { ClinicTenant } from '@/lib/types';
import { Star, ShieldCheck, HeartPulse, Clock, Sparkles, PhoneCall, Calendar } from 'lucide-react';

interface HeroSectionProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ clinic, onOpenBooking }) => {
  return (
    <section className="relative overflow-hidden py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-slate-50/50 to-slate-100/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border shadow-sm bg-white"
                 style={{ borderColor: `${clinic.theme.primaryColor}30`, color: clinic.theme.primaryColor }}>
              <Sparkles className="w-4 h-4" />
              <span>{clinic.district} Bölgesinin Güvenilir Sağlık Merkezi</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              {clinic.tagline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {clinic.description}
            </p>

            {/* Quick badges */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Ruhsatlı & Steril Ameliyathane</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                <HeartPulse className="w-4 h-4 text-rose-500" />
                <span>Dijital Röntgen & Doppler USG</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>{clinic.workingHoursWeekdays}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-white shadow-lg transition hover:shadow-xl hover:opacity-95 active:scale-95"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                <Calendar className="w-5 h-5" />
                <span>Online Randevu Oluştur</span>
              </button>

              <a
                href={`tel:${clinic.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-slate-800 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 transition"
              >
                <PhoneCall className="w-5 h-5 text-slate-500" />
                <span>Kliniği Ara: {clinic.phone}</span>
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium">
                <strong className="text-slate-900 font-bold">{clinic.ratingAverage} / 5.0</strong> — {clinic.reviewsCount} Google doğrulanmış hasta yorumu
              </div>
            </div>
          </div>

          {/* Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div 
                className="absolute -inset-2 rounded-3xl opacity-20 blur-xl"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              />
              
              <div className="relative rounded-3xl overflow-hidden border border-white/60 bg-white shadow-2xl">
                <img
                  src={clinic.heroImageUrl || "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=800"}
                  alt={clinic.name}
                  className="w-full h-80 sm:h-96 object-cover"
                />

                {/* Floating highlight badge */}
                <div className="p-6 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hekim Kadrosu</p>
                      <p className="text-base font-bold text-slate-900">{clinic.doctors.length} Uzman Veteriner Hekim</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      Aktif Nöbet
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 border-t border-slate-100 pt-3 flex items-center justify-between">
                    <span>📍 {clinic.address}</span>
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
