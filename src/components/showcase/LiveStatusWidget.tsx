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
import { ClinicTenant, SupportedLocale } from '@/lib/types';
import { Clock, ShieldAlert, Sparkles } from 'lucide-react';

interface LiveStatusWidgetProps {
  clinic: ClinicTenant;
  lang?: SupportedLocale;
}

export const LiveStatusWidget: React.FC<LiveStatusWidgetProps> = ({ clinic, lang = 'tr' }) => {
  const [activeMessageIndex, setActiveMessageIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const statusMessages = lang === 'tr' ? [
    'Açık • Randevu & Acil Kabul Ediliyor',
    '⚡ Ortalama Acil Müdahale: 4 Dk',
    '🐱 Fear-Free® Strestiz Klinik',
    '🔬 15 Dk Dijital Laboratuvar',
  ] : [
    'Open Now • Routine & Urgent Visits Accepted',
    '⚡ Average Emergency Response: 4 Mins',
    '🐱 Fear-Free® Feline-Friendly Care',
    '🔬 15-Min On-Site Diagnostic Lab',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setActiveMessageIndex((prev) => (prev + 1) % statusMessages.length);
        setFade(true);
      }, 250);
    }, 3500);

    return () => clearInterval(interval);
  }, [statusMessages.length]);

  return (
    <div className="inline-flex flex-wrap items-center gap-2 p-1.5 pr-4 rounded-full bg-white/95 backdrop-blur border border-slate-200/90 shadow-sm text-xs font-semibold text-slate-700 transition hover:shadow-md">
      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/90 shadow-xs">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className={`transition-opacity duration-300 font-bold ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'}`}>
          {statusMessages[activeMessageIndex]}
        </span>
      </span>

      <span className="hidden sm:inline-flex items-center gap-1 text-slate-500 font-medium">
        <Clock className="w-3.5 h-3.5 text-slate-400" />
        <span>
          {lang === 'tr' ? `Hafta İçi: ${clinic.workingHoursWeekdays}` : `Weekdays: ${clinic.workingHoursWeekdays}`}
        </span>
      </span>

      {clinic.emergencyAvailable247 && (
        <span className="hidden md:inline-flex items-center gap-1 text-rose-600 font-bold border-l border-slate-200 pl-2.5">
          <ShieldAlert className="w-3.5 h-3.5 animate-pulse text-rose-600" />
          <span>{lang === 'tr' ? '7/24 Nöbetçi Ekip Hazır' : '24/7 On-Duty Team Ready'}</span>
        </span>
      )}
    </div>
  );
};

