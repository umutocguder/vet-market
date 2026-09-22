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
import { ClinicTenant, HealthPackage, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { Check, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

interface HealthPackagesProps {
  clinic: ClinicTenant;
  onSelectPackage: (pkg: HealthPackage) => void;
  lang?: SupportedLocale;
}

export const HealthPackages: React.FC<HealthPackagesProps> = ({ clinic, onSelectPackage, lang = 'tr' }) => {
  const t = getTranslation(lang);
  
  const packages: HealthPackage[] = t.packages.plans.map((p, index) => ({
    id: p.id,
    name: p.name,
    targetAudience: p.targetAudience,
    badge: p.badge,
    isPopular: index === 0,
    features: p.features,
  }));

  return (
    <section id="packages" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t.packages.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.packages.title}
          </h2>
          <p className="text-base text-slate-600">
            {t.packages.subtitle}
          </p>
        </div>

        {/* Packages Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between ${
                  pkg.isPopular
                    ? 'bg-white border-2 shadow-2xl scale-105 z-10'
                    : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg'
                }`}
                style={{
                  borderColor: pkg.isPopular ? clinic.theme.primaryColor : undefined
                }}
              >
                {pkg.isPopular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-md flex items-center gap-1.5"
                    style={{ backgroundColor: clinic.theme.primaryColor }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{pkg.badge || t.packages.popularBadge}</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    {!pkg.isPopular && pkg.badge && (
                      <span className="inline-block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        {pkg.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-black text-slate-900">{pkg.name}</h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{pkg.targetAudience}</p>
                  </div>

                  <div className="space-y-3 border-t border-slate-100 pt-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.packages.packageIncludes}</p>
                    <ul className="space-y-3">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${clinic.theme.primaryColor}15`, color: clinic.theme.primaryColor }}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-slate-100">
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className="w-full py-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-md active:scale-95"
                    style={{
                      backgroundColor: pkg.isPopular ? clinic.theme.primaryColor : '#0f172a',
                      color: '#ffffff'
                    }}
                  >
                    <span>{t.packages.selectBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
