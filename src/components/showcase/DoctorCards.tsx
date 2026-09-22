/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import { ClinicTenant, StaffDoctor, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { Award, GraduationCap, CheckCircle, Calendar } from 'lucide-react';

interface DoctorCardsProps {
  clinic: ClinicTenant;
  onSelectDoctor?: (doctor: StaffDoctor) => void;
  lang?: SupportedLocale;
}

export const DoctorCards: React.FC<DoctorCardsProps> = ({ clinic, onSelectDoctor, lang = 'tr' }) => {
  const t = getTranslation(lang);

  return (
    <section id="doctors" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200 shadow-sm">
            <Award className="w-4 h-4 text-amber-500" />
            <span>{t.doctors.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.doctors.title}
          </h2>
          <p className="text-base text-slate-600">
            {t.doctors.subtitle}
          </p>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {clinic.doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Doctor Photo */}
                <div className="relative h-72 w-full overflow-hidden bg-slate-100">
                  <img
                    src={doctor.photoUrl}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-slate-700 flex items-center gap-1.5 shadow-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t.doctors.diplomaNo}: {doctor.diplomaNo}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-md"
                      style={{ backgroundColor: clinic.theme.primaryColor }}
                    >
                      {doctor.specialty}
                    </span>
                  </div>
                </div>

                {/* Bio & Details */}
                <div className="p-6 sm:p-7 space-y-3">
                  <h3 className="text-xl font-black text-slate-900">
                    {doctor.name}
                  </h3>

                  <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    <span>{doctor.title}</span>
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed pt-1">
                    {doctor.bio}
                  </p>
                </div>
              </div>

              {onSelectDoctor && (
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onSelectDoctor(doctor)}
                    className="w-full py-3 px-4 rounded-xl text-xs font-black border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition text-slate-800 flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>
                      {lang === 'tr' 
                        ? `${doctor.name.split(' ')[0]} Hoca’dan Randevu Al` 
                        : `Book Appointment with Dr. ${doctor.name.split(' ').slice(-1)[0]}`}
                    </span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
