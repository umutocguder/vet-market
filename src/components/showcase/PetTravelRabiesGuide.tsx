/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useMemo } from 'react';
import { Plane, Calendar, ShieldCheck, CheckCircle2, AlertCircle, Clock, FileText, MessageCircle, ArrowRight } from 'lucide-react';
import { ClinicTenant } from '@/lib/types';

interface PetTravelRabiesGuideProps {
  tenant: ClinicTenant;
  lang?: 'tr' | 'en';
}

export function PetTravelRabiesGuide({ tenant, lang = 'tr' }: PetTravelRabiesGuideProps) {
  // Default rabies vaccine date: 30 days ago
  const [rabiesDate, setRabiesDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 15);
    return d.toISOString().split('T')[0];
  });
  const [destination, setDestination] = useState<'eu' | 'uk' | 'usa' | 'other'>('eu');

  const timeline = useMemo(() => {
    const vacDate = new Date(rabiesDate);
    if (isNaN(vacDate.getTime())) {
      return null;
    }

    // 1. Blood draw: Vaccine + 30 days
    const bloodDrawDate = new Date(vacDate);
    bloodDrawDate.setDate(bloodDrawDate.getDate() + 30);

    // 2. Lab result: Blood draw + 15 days
    const labResultDate = new Date(bloodDrawDate);
    labResultDate.setDate(labResultDate.getDate() + 15);

    // 3. Flight eligibility: EU requires 90 days (3 months) after blood draw date
    const flightDate = new Date(bloodDrawDate);
    flightDate.setDate(flightDate.getDate() + 90);

    // Days remaining from today until earliest flight
    const today = new Date();
    const diffMs = flightDate.getTime() - today.getTime();
    const daysUntilFlight = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

    const formatDate = (d: Date) => d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    return {
      bloodDraw: formatDate(bloodDrawDate),
      labResult: formatDate(labResultDate),
      flightDate: formatDate(flightDate),
      daysUntilFlight,
      isEligibleSoon: daysUntilFlight <= 30
    };
  }, [rabiesDate, lang]);

  const travelWhatsAppUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba ${tenant.name}, evcil hayvanımla yurt dışına (${destination.toUpperCase()}) seyahat planlıyorum.\nKuduz Aşı Tarihi: ${rabiesDate}\nKuduz Titre Testi (FAVN), mikroçip ve Tarım İlçe sağlık sertifikası randevusu için bilgi alabilir miyim?`
  )}`;

  return (
    <section id="travel-guide" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800 border border-sky-200 mb-3">
            <Plane className="w-3.5 h-3.5" />
            <span>{lang === 'tr' ? 'AB & Uluslararası Evcil Hayvan Pasaport Standartları' : 'International Pet Travel & Passport Standards'}</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            {lang === 'tr' ? 'Yurt Dışı Çıkış & Kuduz Titre Testi (FAVN) Takvimi' : 'Pet International Travel & Rabies Titer Calculator'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {lang === 'tr'
              ? 'Avrupa Birliği, İngiltere ve ABD kurallarına uygun olarak kan alım, bekleme süresi ve en erken uçuş tarihinizi resmi protokollerle hesaplayın.'
              : 'Calculate mandatory blood draw and 90-day waiting periods for EU and international travel compliance.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Input & Timeline Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {lang === 'tr' ? 'Son Kuduz Aşı Tarihi *' : 'Last Rabies Vaccine Date *'}
                </label>
                <input
                  type="date"
                  value={rabiesDate}
                  onChange={(e) => setRabiesDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {lang === 'tr' ? 'Gidilecek Ülke / Bölge' : 'Destination'}
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="eu">{lang === 'tr' ? 'Avrupa Birliği (Almanya, Fransa, İtalya vb.)' : 'European Union (EU)'}</option>
                  <option value="uk">{lang === 'tr' ? 'Birleşik Krallık (İngiltere)' : 'United Kingdom (UK)'}</option>
                  <option value="usa">{lang === 'tr' ? 'Amerika Birleşik Devletleri (ABD / CDC)' : 'United States (CDC)'}</option>
                  <option value="other">{lang === 'tr' ? 'Diğer Ülkeler' : 'Other Countries'}</option>
                </select>
              </div>
            </div>

            {/* Calculated Timeline Steps */}
            {timeline && (
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black text-xs shrink-0">
                    1
                  </div>
                  <div>
                    <span className="text-xs font-bold text-sky-950 uppercase tracking-wide">
                      {lang === 'tr' ? 'En Erken Kan Alım Tarihi (Aşıdan 30 Gün Sonra)' : 'Earliest Titer Blood Draw (Vaccine + 30d)'}
                    </span>
                    <p className="text-sm font-extrabold text-sky-900 mt-0.5">{timeline.bloodDraw}</p>
                    <p className="text-[11px] text-sky-700 mt-0.5">
                      {lang === 'tr' 
                        ? 'Kuduz antikorlarının kanda yeterli seviyeye (≥ 0.5 IU/ml) ulaşması için yasal olarak 30 gün beklenmesi şarttır.'
                        : 'Allows sufficient antibody production prior to serum antibody measurement.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center font-black text-xs shrink-0">
                    2
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                      {lang === 'tr' ? 'Tahmini Onaylı Laboratuvar Rapor Tarihi' : 'Approved Lab Titer Certificate'}
                    </span>
                    <p className="text-sm font-extrabold text-amber-900 mt-0.5">{timeline.labResult}</p>
                    <p className="text-[11px] text-amber-700 mt-0.5">
                      {lang === 'tr'
                        ? 'Kan serumu Tarım Bakanlığı Etlik Veteriner Kontrol Merkez Enstitüsü’ne gönderilir ve resmi sertifika düzenlenir.'
                        : 'Certified ELISA FAVN test processed at government reference diagnostic laboratory.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/90 border border-emerald-300 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-bold text-emerald-950 uppercase tracking-wide">
                        {lang === 'tr' ? 'Yurt Dışına En Erken Çıkış Tarihi (Kan Alımı + 90 Gün)' : 'Earliest Departure Date (Blood Draw + 90d)'}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-600 text-white">
                        {lang === 'tr' ? `${timeline.daysUntilFlight} Gün Kaldı` : `${timeline.daysUntilFlight} Days Remaining`}
                      </span>
                    </div>
                    <p className="text-base font-black text-emerald-900 mt-1">{timeline.flightDate}</p>
                    <p className="text-[11px] text-emerald-800 mt-0.5">
                      {lang === 'tr'
                        ? 'AB Yönetmeliği (576/2013) gereğince kan alım tarihinden itibaren 3 takvim ayı dolmadan hiçbir havayolu hayvanı kabul edemez.'
                        : 'EU Regulation 576/2013 mandates a strict 3-month waiting period from the date of blood collection.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2">
              <a
                href={travelWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'tr' ? 'Kliniğimizle Yurt Dışı Çıkış Randevusu Planlayın' : 'Schedule Pet Travel Consultation'}</span>
              </a>
            </div>
          </div>

          {/* Right: Regulatory Checklist */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-sky-600" />
              <span>{lang === 'tr' ? 'Resmi Çıkış Evrakları Kontrol Listesi' : 'Required Travel Documentation'}</span>
            </h3>

            <div className="space-y-3 text-xs">
              {[
                {
                  titleTr: '1. ISO 11784/11785 Uyumlu Mikroçip',
                  titleEn: '1. ISO 11784/11785 Standard Microchip',
                  descTr: 'Mikroçip mutlaka kuduz aşısından önce veya aşıyla aynı gün takılmış olmalıdır.'
                },
                {
                  titleTr: '2. Kuduz Titre Testi (FAVN / RNATT)',
                  titleEn: '2. Rabies Titer Test Certificate',
                  descTr: 'Antikor seviyesi ≥ 0.5 IU/ml olmalı ve akredite devlet enstitüsünce onaylanmalıdır.'
                },
                {
                  titleTr: '3. İç & Dış Parazit Uygulaması (Echinococcus)',
                  titleEn: '3. Tapeworm (Echinococcus) Treatment',
                  descTr: 'Özellikle Birleşik Krallık, İrlanda ve Finlandiya için uçuştan 24-120 saat önce hekim kaşesi zorunludur.'
                },
                {
                  titleTr: '4. Tarım İlçe Müdürlüğü Çıkış Sertifikası',
                  titleEn: '4. Official Government Veterinary Certificate',
                  descTr: 'Uçuştan en fazla 48 saat önce kliniğimizden alınan sağlık raporu ile İlçe Tarım Müdürlüğü’nden onaylanır.'
                }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{lang === 'tr' ? item.titleTr : item.titleEn}</span>
                  </div>
                  <p className="text-slate-500 text-[11px] leading-relaxed pl-5">
                    {item.descTr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
