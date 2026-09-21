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
import { ClinicTenant } from '@/lib/types';
import { Phone, ShieldAlert, Calendar, MessageCircle, Menu, X, Clock } from 'lucide-react';

interface ClinicHeaderProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
}

export const ClinicHeader: React.FC<ClinicHeaderProps> = ({ clinic, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm transition-all">
      {/* Top emergency announcement bar */}
      {clinic.emergencyAvailable247 && (
        <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-rose-600 text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center flex items-center justify-center gap-2 shadow-inner">
          <ShieldAlert className="w-4 h-4 animate-pulse text-white shrink-0" />
          <span>7/24 Acil & Nöbetçi Veteriner Hattı:</span>
          <a
            href={`tel:${clinic.emergencyPhone}`}
            className="underline font-black tracking-wide hover:text-rose-100 transition"
          >
            {clinic.emergencyPhone}
          </a>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-md transition-transform hover:scale-105"
            style={{ backgroundColor: clinic.theme.primaryColor }}
          >
            {clinic.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-900 leading-tight">
                {clinic.name}
              </h1>
              <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Açık</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {clinic.district}, {clinic.city}
            </p>
          </div>
        </div>

        {/* Navigation items (desktop) */}
        <nav className="hidden lg:flex items-center gap-5 text-xs sm:text-sm font-bold text-slate-600">
          <a href="#services" className="hover:text-slate-900 transition">Hizmetler</a>
          <a href="#pharmacy" className="hover:text-slate-900 transition">Klinik Eczane</a>
          <a href="#calculator" className="hover:text-slate-900 transition">Aşı Hesaplayıcı</a>
          <a href="#packages" className="hover:text-slate-900 transition">Paketler</a>
          <a href="#doctors" className="hover:text-slate-900 transition">Hekimler</a>
          <a href={`/${clinic.slug}/passport/pass-limon-001`} target="_blank" className="text-amber-600 hover:text-amber-700 flex items-center gap-1 font-extrabold transition">
            <span>Örnek Aşı Karnesi</span>
            <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full">QR</span>
          </a>
        </nav>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(`Merhaba ${clinic.name}, danışmak ve randevu almak istiyorum.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition border border-emerald-200 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white shadow-md hover:shadow-lg transition hover:opacity-95 active:scale-95"
            style={{ backgroundColor: clinic.theme.primaryColor }}
          >
            <Calendar className="w-4 h-4" />
            <span>Randevu Al</span>
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            aria-label="Menüyü Aç"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3 font-bold text-sm text-slate-700">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">Hizmetlerimiz</a>
            <a href="#packages" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">Koruyucu Sağlık Paketleri</a>
            <a href="#doctors" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">Uzman Hekim Kadromuz</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">Hasta & Aile Yorumları</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">İletişim & Konum</a>
          </nav>
          
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={`tel:${clinic.emergencyPhone}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-black text-white bg-rose-600 text-xs shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>7/24 Acil Hattı: {clinic.emergencyPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
