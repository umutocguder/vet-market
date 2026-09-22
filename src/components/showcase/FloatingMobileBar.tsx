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
import { getTranslation } from '@/lib/i18n';
import { PhoneCall, Calendar, MessageCircle } from 'lucide-react';

interface FloatingMobileBarProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
  lang?: SupportedLocale;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ clinic, onOpenBooking, lang = 'tr' }) => {
  const t = getTranslation(lang);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 p-3 sm:hidden shadow-2xl flex items-center gap-2">
      <a
        href={`tel:${clinic.emergencyAvailable247 ? clinic.emergencyPhone : clinic.phone}`}
        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-black text-xs text-white bg-rose-600 active:scale-95 transition shadow-md"
      >
        <PhoneCall className="w-4 h-4 animate-pulse" />
        <span>{t.floatingBar.callNow}</span>
      </a>

      <button
        onClick={onOpenBooking}
        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-black text-xs text-white active:scale-95 transition shadow-md"
        style={{ backgroundColor: clinic.theme.primaryColor }}
      >
        <Calendar className="w-4 h-4" />
        <span>{t.floatingBar.bookOnline}</span>
      </button>

      <a
        href={`https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(
          lang === 'tr' ? `Merhaba ${clinic.name}, WhatsApp hattınızdan yazıyorum.` : `Hello ${clinic.name}, I am contacting you via WhatsApp.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-xl flex items-center justify-center bg-emerald-50 border border-emerald-200 text-emerald-600 active:scale-95 transition shrink-0"
        title="WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
};
