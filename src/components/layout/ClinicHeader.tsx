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
import { ClinicTenant, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { Phone, ShieldAlert, Calendar, MessageCircle, Menu, X, Globe } from 'lucide-react';

interface ClinicHeaderProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
  onOpenRefill?: () => void;
  lang?: SupportedLocale;
  onToggleLang?: () => void;
  locationNotice?: string;
}

export const ClinicHeader: React.FC<ClinicHeaderProps> = ({ 
  clinic, 
  onOpenBooking, 
  onOpenRefill,
  lang = 'tr',
  onToggleLang,
  locationNotice
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getTranslation(lang);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm transition-all">
      {/* Top Area 1: Emergency & Announcement Bar with Continuous Marquee Ticker */}
      <div className="bg-gradient-to-r from-rose-700 via-rose-600 to-rose-700 text-white text-xs sm:text-sm font-semibold py-1.5 shadow-inner overflow-hidden relative group border-b border-rose-800/40">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center justify-between gap-2">
          {/* Pinned Emergency Hotline Left Badge */}
          <div className="z-10 bg-rose-800/90 backdrop-blur-sm px-2.5 sm:px-3.5 py-1 rounded-lg flex items-center gap-1.5 sm:gap-2 shrink-0 border border-rose-500/40 shadow-sm">
            <ShieldAlert className="w-4 h-4 animate-pulse text-white shrink-0" />
            <span className="font-extrabold tracking-wide uppercase text-[10px] sm:text-xs text-rose-100 hidden sm:inline">
              {t.marquee.emergencyHotline}
            </span>
            <span className="font-extrabold tracking-wide uppercase text-[10px] text-rose-100 sm:hidden">
              {t.nav.emergencyShort}:
            </span>
            <a
              href={`tel:${clinic.emergencyPhone}`}
              className="underline font-black tracking-wider text-white hover:text-rose-200 transition"
            >
              {clinic.emergencyPhone}
            </a>
          </div>

          {/* Scrolling Infinite Marquee Tape */}
          <div className="overflow-hidden whitespace-nowrap flex-1 flex items-center mx-1 sm:mx-3 select-none">
            <div className="animate-marquee flex items-center gap-6 sm:gap-8 py-0.5 text-xs text-rose-50 font-medium">
              {[...t.marquee.topAnnouncements, ...t.marquee.topAnnouncements].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 shrink-0">
                  <span className="text-sm">{item.icon}</span>
                  <span className="font-bold tracking-tight">{item.text}</span>
                  <span className="text-rose-300/60 font-black text-[10px]">✦</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pinned Right Section: Location Notice & Language Switcher */}
          <div className="z-10 bg-rose-800/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-lg flex items-center gap-2 shrink-0 border border-rose-500/40 shadow-sm">
            {locationNotice && (
              <span className="hidden xl:inline-flex items-center gap-1 text-[11px] text-rose-100 font-medium">
                <span>📍</span>
                <span>{locationNotice}</span>
              </span>
            )}

            {onToggleLang && (
              <button
                onClick={onToggleLang}
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-black px-2 sm:px-2.5 py-0.5 rounded-md bg-white/20 hover:bg-white/30 text-white transition border border-white/40 shrink-0 active:scale-95 shadow-sm"
                title={lang === 'tr' ? 'Switch to English' : 'Türkçe Dilini Seç'}
              >
                <span>{lang === 'tr' ? '🇬🇧 EN' : '🇹🇷 TR'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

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
                <span>{t.nav.open}</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {clinic.district}, {clinic.city}
            </p>
          </div>
        </div>

        {/* Navigation items (desktop) */}
        <nav className="hidden xl:flex items-center gap-3 text-xs font-bold text-slate-600">
          <a href="#services" className="hover:text-slate-900 transition">{t.nav.services}</a>
          <a href="#toxicity-checker" className="text-rose-600 hover:text-rose-700 flex items-center gap-1 transition">
            <span>{t.nav.toxicity}</span>
            <span className="text-[9px] bg-rose-100 text-rose-800 px-1 py-0.5 rounded font-black">{t.nav.emergencyPill}</span>
          </a>
          <a href="#travel-guide" className="hover:text-sky-700 text-sky-700 flex items-center gap-1 transition">
            <span>{t.nav.travel}</span>
            <span className="text-[9px] bg-sky-100 text-sky-800 px-1 py-0.5 rounded font-black">{t.nav.abPill}</span>
          </a>
          <a href="#bcs-calculator" className="hover:text-emerald-700 text-emerald-700 flex items-center gap-1 transition">
            <span>{t.nav.bcs}</span>
          </a>
          <a href={`/${clinic.slug}/hospitalized/hosp-limon-001`} target="_blank" className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-bold transition">
            <span>{t.nav.hospitalized}</span>
            <span className="text-[9px] bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded font-mono">{t.nav.icuPill}</span>
          </a>
          <a href={`/${clinic.slug}/lab/lab-limon-001`} target="_blank" className="text-sky-600 hover:text-sky-700 flex items-center gap-1 font-bold transition">
            <span>{t.nav.lab}</span>
            <span className="text-[9px] bg-sky-100 text-sky-800 px-1 py-0.5 rounded font-mono">{t.nav.labPill}</span>
          </a>
          <a href={`/${clinic.slug}/passport/pass-limon-001`} target="_blank" className="text-amber-600 hover:text-amber-700 flex items-center gap-1 font-extrabold transition">
            <span>{t.nav.passport}</span>
            <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full">{t.nav.qrPill}</span>
          </a>
        </nav>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Prominent Language Switcher Pill in main bar */}
          {onToggleLang && (
            <button
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-black text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition border border-slate-300 active:scale-95 shadow-sm"
              title={lang === 'tr' ? 'Switch language to English' : 'Türkçe diline geç'}
            >
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <span>{lang === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN'}</span>
            </button>
          )}

          {onOpenRefill && (
            <button
              onClick={onOpenRefill}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition border border-slate-200"
            >
              <span>💊</span>
              <span>{t.nav.refill}</span>
            </button>
          )}

          <a
            href={`https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(
              lang === 'tr' 
                ? `Merhaba ${clinic.name}, danışmak ve randevu almak istiyorum.`
                : `Hello ${clinic.name}, I would like to consult and book a veterinary appointment.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition border border-emerald-200 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-4 sm:px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white shadow-md hover:shadow-lg transition hover:opacity-95 active:scale-95"
            style={{ backgroundColor: clinic.theme.primaryColor }}
          >
            <Calendar className="w-4 h-4" />
            <span>{t.nav.bookAppointment}</span>
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            aria-label="Menüyü Aç"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Top Area 2: Sub-Header Live Feed & Hospital Trust Ticker Ribbon */}
      <div className="bg-slate-900 text-slate-200 text-xs font-semibold py-1.5 px-2 overflow-hidden border-t border-b border-slate-800/90 relative group shadow-inner">
        <div className="max-w-7xl mx-auto flex items-center">
          {/* Pinned Live indicator badge */}
          <div className="z-10 bg-slate-900/95 pl-2 sm:pl-3 pr-3 sm:pr-4 py-0.5 flex items-center gap-2 shrink-0 border-r border-slate-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-black text-[10px] sm:text-[11px] uppercase tracking-wider text-emerald-400">
              {t.marquee.liveFeed}
            </span>
          </div>

          {/* Smooth Continuous Marquee Tape */}
          <div className="overflow-hidden whitespace-nowrap flex-1 ml-2 sm:ml-3 select-none">
            <div className="animate-marquee-slow flex items-center gap-6 sm:gap-8 py-0.5">
              {[...t.marquee.subHeaderFeed, ...t.marquee.subHeaderFeed].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-300 hover:text-white transition shrink-0">
                  <span className="text-emerald-400 text-sm">{item.icon}</span>
                  <span className="font-bold tracking-tight text-[11px] sm:text-xs">{item.text}</span>
                  <span className="text-slate-600 font-black text-[10px]">✦</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-6 py-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3 font-bold text-sm text-slate-700">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">{t.nav.services}</a>
            <a href="#toxicity-checker" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-rose-600">{t.nav.toxicity}</a>
            <a href="#travel-guide" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-sky-600">{t.nav.travel}</a>
            <a href="#bcs-calculator" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">{t.nav.bcs}</a>
            <a href="#packages" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">{t.nav.packages}</a>
            <a href="#doctors" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">{t.nav.doctors}</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">{t.nav.reviews}</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-emerald-600">{t.nav.contact}</a>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {onToggleLang && (
              <button
                onClick={() => {
                  onToggleLang();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 transition"
              >
                <Globe className="w-4 h-4 text-indigo-600" />
                <span>{lang === 'tr' ? 'Language: English (Switch to 🇬🇧 EN)' : 'Dil: Türkçe (🇹🇷 TR\'ye geç)'}</span>
              </button>
            )}

            <a
              href={`tel:${clinic.emergencyPhone}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-black text-white bg-rose-600 text-xs shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>{t.nav.emergency} {clinic.emergencyPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
