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
import { ClinicTenant, ClinicService, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { Syringe, Stethoscope, Scissors, Heart, Microscope, Activity, Sparkles, Clock, ArrowRight } from 'lucide-react';

interface ServicesGridProps {
  clinic: ClinicTenant;
  onSelectService: (service: ClinicService) => void;
  lang?: SupportedLocale;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ clinic, onSelectService, lang = 'tr' }) => {
  const [activeTab, setActiveTab] = useState('all');
  const t = getTranslation(lang);

  const categories = [
    { key: 'all', label: t.services.categories.all },
    { key: 'routine', label: t.services.categories.routine },
    { key: 'surgery', label: t.services.categories.surgery },
    { key: 'laboratory', label: t.services.categories.laboratory },
    { key: 'dental', label: t.services.categories.dental },
  ];

  const filteredServices = activeTab === 'all'
    ? clinic.services
    : clinic.services.filter(s => s.category === activeTab);

  const getIcon = (name: ClinicService['iconName']) => {
    switch (name) {
      case 'vaccine':
        return <Syringe className="w-6 h-6" />;
      case 'scalpel':
      case 'bone':
        return <Scissors className="w-6 h-6" />;
      case 'heart':
        return <Heart className="w-6 h-6" />;
      case 'microscope':
        return <Microscope className="w-6 h-6" />;
      case 'teeth':
        return <Activity className="w-6 h-6" />;
      case 'stethoscope':
      default:
        return <Stethoscope className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.services.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-base text-slate-600">
            {t.services.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeTab === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                }`}
                style={{
                  backgroundColor: isActive ? clinic.theme.primaryColor : undefined
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-3xl p-7 sm:p-8 bg-slate-50/70 border border-slate-200/90 hover:border-slate-300 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: clinic.theme.primaryColor }}
                >
                  {getIcon(service.iconName)}
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'tr' 
                      ? `Süre: ~${service.durationMinutes} dakika` 
                      : `Duration: ~${service.durationMinutes} mins`}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/80">
                <button
                  onClick={() => onSelectService(service)}
                  className="w-full inline-flex items-center justify-between font-bold text-sm transition group/btn"
                  style={{ color: clinic.theme.primaryColor }}
                >
                  <span>{t.services.bookBtn}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
