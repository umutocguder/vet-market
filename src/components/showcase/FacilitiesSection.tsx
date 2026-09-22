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
import { ClinicTenant, ClinicFacility, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { Building, ShieldCheck } from 'lucide-react';

interface FacilitiesSectionProps {
  clinic: ClinicTenant;
  lang?: SupportedLocale;
}

const DEFAULT_FACILITY_IMAGES = [
  'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
];

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ clinic, lang = 'tr' }) => {
  const t = getTranslation(lang);
  
  const facilities: ClinicFacility[] = t.facilities.items.map((item, index) => ({
    id: `fac-${index + 1}`,
    title: item.title,
    description: item.desc,
    badge: item.badge,
    imageUrl: DEFAULT_FACILITY_IMAGES[index] || DEFAULT_FACILITY_IMAGES[0],
  }));

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 shadow-sm">
            <Building className="w-4 h-4 text-sky-600" />
            <span>{t.facilities.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.facilities.title}
          </h2>
          <p className="text-base text-slate-600">
            {t.facilities.subtitle}
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              className="group rounded-3xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden bg-slate-200">
                <img
                  src={fac.imageUrl}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-slate-800 shadow-sm">
                  {fac.badge}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-slate-800 transition">
                    {fac.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {lang === 'tr' 
                      ? 'Veteriner Hekimler Odası & Uluslararası Standartlarda' 
                      : 'Compliant with International Veterinary Hospital Standards'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
