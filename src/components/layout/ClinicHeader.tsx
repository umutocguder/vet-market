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
import { Phone, ShieldAlert, Calendar, MessageCircle } from 'lucide-react';

interface ClinicHeaderProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
}

export const ClinicHeader: React.FC<ClinicHeaderProps> = ({ clinic, onOpenBooking }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm transition-all">
      {/* Top emergency announcement bar if available */}
      {clinic.emergencyAvailable247 && (
        <div className="bg-rose-600 text-white text-xs sm:text-sm font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2">
          <ShieldAlert className="w-4 h-4 animate-pulse" />
          <span>7/24 Acil & Nöbetçi Veteriner Hattı:</span>
          <a href={`tel:${clinic.emergencyPhone}`} className="underline font-bold hover:text-rose-100 transition">
            {clinic.emergencyPhone}
          </a>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-md"
            style={{ backgroundColor: clinic.theme.primaryColor }}
          >
            {clinic.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {clinic.name}
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              {clinic.district}, {clinic.city}
            </p>
          </div>
        </div>

        {/* Navigation items (desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a href="#services" className="hover:text-clinic-primary transition">Hizmetler</a>
          <a href="#doctors" className="hover:text-clinic-primary transition">Hekimlerimiz</a>
          <a href="#reviews" className="hover:text-clinic-primary transition">Yorumlar</a>
          <a href="#contact" className="hover:text-clinic-primary transition">İletişim & Konum</a>
        </nav>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(`Merhaba ${clinic.name}, randevu veya bilgi almak istiyorum.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition border border-emerald-200"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-white shadow-md transition hover:opacity-90 active:scale-95"
            style={{ backgroundColor: clinic.theme.primaryColor }}
          >
            <Calendar className="w-4 h-4" />
            <span>Randevu Al</span>
          </button>
        </div>
      </div>
    </header>
  );
};
