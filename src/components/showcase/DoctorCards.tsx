/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import { ClinicTenant, StaffDoctor } from '@/lib/types';
import { Award, GraduationCap, CheckCircle } from 'lucide-react';

interface DoctorCardsProps {
  clinic: ClinicTenant;
  onSelectDoctor?: (doctor: StaffDoctor) => void;
}

export const DoctorCards: React.FC<DoctorCardsProps> = ({ clinic, onSelectDoctor }) => {
  return (
    <section id="doctors" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Uzman Kadromuz</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Deneyimli & Sevgi Dolu Hekimlerimiz
          </h2>
          <p className="text-base text-slate-600">
            Bilimsel yaklaşımlar, modern tıp teknolojileri ve sonsuz hayvan sevgisiyle çalışan hekim ekibimizle tanışın.
          </p>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {clinic.doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Doctor Photo */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
                <img
                  src={doctor.photoUrl}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-slate-700 flex items-center gap-1 shadow-sm">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{doctor.diplomaNo}</span>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span 
                    className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-2"
                    style={{ backgroundColor: `${clinic.theme.primaryColor}15`, color: clinic.theme.primaryColor }}
                  >
                    {doctor.specialty}
                  </span>
                  
                  <h3 className="text-xl font-bold text-slate-900">
                    {doctor.name}
                  </h3>

                  <p className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>{doctor.title}</span>
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doctor.bio}
                  </p>
                </div>

                {onSelectDoctor && (
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      onClick={() => onSelectDoctor(doctor)}
                      className="w-full py-2.5 rounded-lg text-xs font-bold border border-slate-200 hover:bg-slate-50 transition text-slate-700"
                    >
                      Bu Hekimden Randevu İste
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
