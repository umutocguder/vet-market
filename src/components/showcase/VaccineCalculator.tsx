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
import { ClinicTenant, PetType } from '@/lib/types';
import { Calculator, Calendar, Heart, ShieldCheck, Sparkles, ArrowRight, Clock } from 'lucide-react';

interface VaccineCalculatorProps {
  clinic: ClinicTenant;
  onOpenBooking: () => void;
}

export const VaccineCalculator: React.FC<VaccineCalculatorProps> = ({ clinic, onOpenBooking }) => {
  const [petType, setPetType] = useState<PetType>('cat');
  const [ageYears, setAgeYears] = useState<number>(2);
  const [ageMonths, setAgeMonths] = useState<number>(0);
  const [lifestyle, setLifestyle] = useState<'indoor' | 'outdoor'>('indoor');

  // Human year calculation formula
  // Cats: 1st year = 15 human yrs, 2nd year = 24, each following year +4
  // Dogs: 1st year = 15, 2nd year = 24, then small/med dog +4-5
  const calculateHumanAge = () => {
    const totalYears = ageYears + ageMonths / 12;
    if (totalYears <= 0) return 1;
    if (totalYears <= 1) return Math.round(totalYears * 15);
    if (totalYears <= 2) return Math.round(15 + (totalYears - 1) * 9);
    return Math.round(24 + (totalYears - 2) * (petType === 'dog' ? 5 : 4));
  };

  const humanAge = calculateHumanAge();

  const getSchedules = () => {
    if (petType === 'cat') {
      return [
        { name: 'Karma Aşı (FVRCP)', frequency: 'Yılda 1 Kez', desc: 'Kedi gençlik hastalığı ve üst solunum yolu enfeksiyonlarına karşı tam koruma.', badge: 'Zorunlu' },
        { name: 'Kuduz Aşısı (Rabies)', frequency: 'Yılda 1 Kez', desc: '5996 sayılı kanun gereği yasal zorunluluktur; ölümcül kuduz virüsünü engeller.', badge: 'Yasal Zorunlu' },
        { name: 'Feline Lösemi (FeLV)', frequency: 'Yılda 1 Kez (Riskli / Dışarı Çıkan)', desc: 'Özellikle dışarı çıkan kedilerde ölümcül lösemi virüsüne karşı bağışıklık.', badge: lifestyle === 'outdoor' ? 'Kritik Önemli' : 'Önerilen' },
        { name: 'İç & Dış Parazit Koruması', frequency: '2-3 Ayda Bir', desc: 'Kene, pire, kalp kurdu ve bağırsak tenyalarına karşı damla veya tablet uygulaması.', badge: 'Sürekli Takip' },
      ];
    } else {
      return [
        { name: 'Karma Aşı (DHPPi-L)', frequency: 'Yılda 1 Kez', desc: 'Gençlik hastalığı (Distemper), kanlı ishal (Parvovirus) ve leptospiroz koruması.', badge: 'Zorunlu' },
        { name: 'Kuduz Aşısı (Rabies)', frequency: 'Yılda 1 Kez', desc: 'Tüm köpekler için yasal olarak zorunlu ölümcül virüs aşısıdır.', badge: 'Yasal Zorunlu' },
        { name: 'Bronchine (Kennel Cough)', frequency: 'Yılda 1 Kez', desc: 'Park ve köpek otellerinde hızla bulaşan barınak öksürüğüne karşı korur.', badge: 'Sosyal Köpekler' },
        { name: 'İç & Dış Parazit Koruması', frequency: '2 Ayda Bir', desc: 'Lyme hastalığı taşıyan keneler, pireler ve paraziter enfeksiyonlara karşı tam kalkan.', badge: 'Sürekli Takip' },
      ];
    }
  };

  const schedules = getSchedules();

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-sky-600" />
            <span>Akıllı Yaş & Aşı Takvimi Asistanı</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Dostunuz Kaç Yaşında & Hangi Aşılar Gerekiyor?
          </h2>
          <p className="text-base text-slate-600">
            Dostunuzun biyolojik insan yaşını hesaplayın ve yaşam tarzına en uygun koruyucu aşı protokolünü saniyeler içinde görüntüleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Panel (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Dostunuzun Bilgilerini Girin</span>
            </h3>

            {/* Species Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPetType('cat')}
                className={`py-3 px-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 transition ${
                  petType === 'cat'
                    ? 'border-emerald-500 bg-white text-emerald-950 shadow-md ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-white'
                }`}
              >
                <span className="text-xl">🐱</span>
                <span>Kedi</span>
              </button>

              <button
                type="button"
                onClick={() => setPetType('dog')}
                className={`py-3 px-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 transition ${
                  petType === 'dog'
                    ? 'border-emerald-500 bg-white text-emerald-950 shadow-md ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-white'
                }`}
              >
                <span className="text-xl">🐶</span>
                <span>Köpek</span>
              </button>
            </div>

            {/* Age Slider / Inputs */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Yaş: {ageYears} Yıl {ageMonths > 0 ? `${ageMonths} Ay` : ''}</span>
              </div>
              <input
                type="range"
                min="0"
                max="18"
                step="1"
                value={ageYears}
                onChange={(e) => setAgeYears(Number(e.target.value))}
                className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>Yavru (0)</span>
                <span>Yetişkin (5)</span>
                <span>Kıdemli (10+)</span>
                <span>18 Yaş</span>
              </div>
            </div>

            {/* Lifestyle */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Yaşam Alanı / Ortamı</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setLifestyle('indoor')}
                  className={`p-2.5 rounded-xl border text-center font-semibold transition ${
                    lifestyle === 'indoor'
                      ? 'border-slate-900 bg-slate-900 text-white shadow'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Yalnızca Ev İçi
                </button>
                <button
                  type="button"
                  onClick={() => setLifestyle('outdoor')}
                  className={`p-2.5 rounded-xl border text-center font-semibold transition ${
                    lifestyle === 'outdoor'
                      ? 'border-slate-900 bg-slate-900 text-white shadow'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Bahçe / Dışarı Çıkan
                </button>
              </div>
            </div>

            {/* Human Age Result Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white space-y-1 shadow-lg">
              <p className="text-xs uppercase tracking-wider font-bold text-emerald-100">İnsan Yaşı Karşılığı</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black">~{humanAge}</span>
                <span className="text-sm font-bold text-emerald-100">İnsan Yaşında</span>
              </div>
              <p className="text-xs text-emerald-50 leading-relaxed pt-1">
                {humanAge < 20 ? 'Gelişim ve eğitim dönemi, koruyucu aşılar kritik önemdedir.' : humanAge < 50 ? 'Yetişkin aktif dönem, yıllık rutin check-up ve diş bakımı gerekir.' : 'Kıdemli dönem, 6 ayda bir kan tahlili ve eklem kontrolleri önerilir.'}
              </p>
            </div>

          </div>

          {/* Schedule & Recommended Protocols (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  {petType === 'cat' ? 'Kedi' : 'Köpek'} Sağlık & Aşı Protokolü
                </h3>
                <p className="text-xs text-slate-500">
                  5996 Sayılı Kanun ve Dünya Küçük Hayvan Veteriner Hekimleri Birliği (WSAVA) standartları
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                {ageYears < 1 ? 'Yavru Protokolü' : 'Yıllık Rapel Protokolü'}
              </span>
            </div>

            <div className="space-y-4">
              {schedules.map((sch, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{sch.name}</h4>
                    </div>
                    <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800">
                      {sch.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pl-10">
                    {sch.desc}
                  </p>

                  <div className="pl-10 flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Önerilen Sıklık: {sch.frequency}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-4 rounded-xl font-black text-white shadow-xl hover:opacity-95 transition flex items-center justify-center gap-2 active:scale-95"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                <Calendar className="w-4 h-4" />
                <span>Bu Aşı Takvimi İçin Randevu Oluştur</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
