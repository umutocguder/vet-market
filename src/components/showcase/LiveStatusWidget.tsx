/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React from 'react';
import { ClinicTenant, SupportedLocale } from '@/lib/types';
import { Clock, ShieldAlert } from 'lucide-react';

interface LiveStatusWidgetProps {
  clinic: ClinicTenant;
  lang?: SupportedLocale;
}

export const LiveStatusWidget: React.FC<LiveStatusWidgetProps> = ({ clinic, lang = 'tr' }) => {
  return (
    <div className="inline-flex flex-wrap items-center gap-2 p-1.5 pr-4 rounded-full bg-white/90 backdrop-blur border border-slate-200/90 shadow-sm text-xs font-semibold text-slate-700">
      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>
          {lang === 'tr' 
            ? 'Açık • Randevu & Acil Kabul Ediliyor' 
            : 'Open Now • Appointments & Emergencies Accepted'}
        </span>
      </span>

      <span className="hidden sm:inline-flex items-center gap-1 text-slate-500">
        <Clock className="w-3.5 h-3.5 text-slate-400" />
        <span>
          {lang === 'tr' ? `Hafta İçi: ${clinic.workingHoursWeekdays}` : `Weekdays: ${clinic.workingHoursWeekdays}`}
        </span>
      </span>

      {clinic.emergencyAvailable247 && (
        <span className="hidden md:inline-flex items-center gap-1 text-rose-600 font-bold border-l border-slate-200 pl-2">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>{lang === 'tr' ? '7/24 Nöbetçi Ekip Hazır' : '24/7 On-Duty Medical Team Ready'}</span>
        </span>
      )}
    </div>
  );
};
