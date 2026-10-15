/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import { ClinicTenant, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { MapPin, Phone, Mail, Clock, ShieldAlert, ExternalLink } from 'lucide-react';

interface ClinicFooterProps {
  clinic: ClinicTenant;
  lang?: SupportedLocale;
}

export const ClinicFooter: React.FC<ClinicFooterProps> = ({ clinic, lang = 'tr' }) => {
  const t = getTranslation(lang);

  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                {clinic.name.charAt(0)}
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {clinic.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {clinic.description}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-1 rounded-full font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>{t.footer.verifiedText}</span>
              </span>
            </div>
          </div>

          {/* Col 2: Contact & Emergency */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {lang === 'tr' ? 'İletişim & Acil' : 'Contact & Emergency'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <a href={`tel:${clinic.phone}`} className="hover:text-white transition">
                  {clinic.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <span className="text-rose-400 font-semibold block">
                    {lang === 'tr' ? '7/24 Acil & Nöbetçi:' : '24/7 Emergency:'}
                  </span>
                  <a href={`tel:${clinic.emergencyPhone}`} className="hover:text-rose-300 font-bold transition">
                    {clinic.emergencyPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <a href={`mailto:${clinic.email}`} className="hover:text-white transition">
                  {clinic.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Working Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.workingHoursTitle}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{lang === 'tr' ? 'Hafta İçi:' : 'Weekdays:'}</span>
                <strong className="text-slate-200">{clinic.workingHoursWeekdays}</strong>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{lang === 'tr' ? 'Hafta Sonu:' : 'Weekends:'}</span>
                <strong className="text-slate-200">{clinic.workingHoursWeekend}</strong>
              </div>
              {clinic.emergencyAvailable247 && (
                <p className="text-xs text-emerald-400 font-medium pt-1">
                  * {lang === 'tr' 
                    ? 'Acil vakalar için 24 saat nöbetçi veteriner hekim bulunmaktadır.' 
                    : 'Emergency and critical care veterinarians are on duty 24/7.'}
                </p>
              )}
            </div>
          </div>

          {/* Col 4: Location & Map */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {lang === 'tr' ? 'Klinik Konumu' : 'Location & Directions'}
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <span>{clinic.address}</span>
            </div>
            <div>
              <a
                href={clinic.socialLinks.googleMaps || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinic.name} ${clinic.address}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition border border-slate-700"
              >
                <span>{lang === 'tr' ? 'Google Haritalarda Aç' : 'Open in Google Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} {clinic.name}. {t.footer.rights}
          </div>

          <div className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="font-bold text-slate-400 hover:text-white transition">VetClinic Dynamic OS</span>
            <span>&bull;</span>
            <a
              href="https://11hopem.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white underline underline-offset-2 transition"
            >
              11Hopem
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
