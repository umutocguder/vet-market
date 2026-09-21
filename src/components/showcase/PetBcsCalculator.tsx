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
import { Scale, Heart, AlertTriangle, CheckCircle2, Flame, Info, MessageCircle, ArrowRight } from 'lucide-react';
import { PetType, ClinicTenant } from '@/lib/types';

interface PetBcsCalculatorProps {
  tenant: ClinicTenant;
  lang?: 'tr' | 'en';
}

type LifestyleStatus = 'neutered_adult' | 'intact_adult' | 'weight_loss' | 'senior' | 'young';

export const BCS_DESCRIPTIONS = {
  1: {
    category: 'critical_underweight',
    labelTr: '1 - Aşırı Zayıf (Kaşektik)',
    labelEn: '1 - Emaciated (Very Underweight)',
    descTr: 'Kaburgalar, omurlar ve leğen kemikleri uzaktan belirgin olarak görünür. Hiç yağ tabakası yoktur, belirgin kas kaybı mevcuttur.',
    descEn: 'Ribs, spine, and pelvis easily visible from distance. No discernable body fat, severe loss of muscle mass.',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    status: 'underweight'
  },
  2: {
    category: 'underweight',
    labelTr: '2 - Zayıf',
    labelEn: '2 - Underweight',
    descTr: 'Kaburgalar deri altından çok kolay görünür. Minimum yağ tabakası vardır, belirgin bel çukuru.',
    descEn: 'Ribs easily visible with minimal fat coverage. Evident waistline and abdominal tuck.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    status: 'underweight'
  },
  3: {
    category: 'mild_underweight',
    labelTr: '3 - Hafif Zayıf',
    labelEn: '3 - Mildly Underweight',
    descTr: 'Kaburgalar hafifçe hissedilir, yağ tabakası incedir. Bel ve karın kıvrımı oldukça belirgindir.',
    descEn: 'Ribs easily palpable with slight fat cover. Pronounced waistline.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    status: 'underweight'
  },
  4: {
    category: 'ideal_slim',
    labelTr: '4 - Fit & Sağlıklı',
    labelEn: '4 - Fit & Lean',
    descTr: 'Kaburgalar hafif bir yağ tabakası altında kolayca hissedilir. Üstten bakıldığında bel kıvrımı bellidir.',
    descEn: 'Ribs easily palpable under light fat layer. Clear waist visible from above.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    status: 'ideal'
  },
  5: {
    category: 'ideal',
    labelTr: '5 - İdeal Kondisyon (Altın Standart)',
    labelEn: '5 - Ideal Body Condition (Gold Standard)',
    descTr: 'Kaburgalar baskı uygulamadan hissedilir. İdeal yağ tabakası mevcuttur. Karın kıvrımı ve bel profili kusursuzdur.',
    descEn: 'Ribs palpable without excess fat cover. Well-proportioned waist and abdominal tuck.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    status: 'ideal'
  },
  6: {
    category: 'mild_overweight',
    labelTr: '6 - Hafif Kilolu',
    labelEn: '6 - Slightly Overweight',
    descTr: 'Kaburgaların üzerinde belirgin yağ tabakası vardır, hafif baskıyla hissedilir. Bel kavisi azalmıştır.',
    descEn: 'Ribs palpable with slight difficulty under excess fat layer. Waist discernible but not prominent.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    status: 'overweight'
  },
  7: {
    category: 'overweight',
    labelTr: '7 - Kilolu',
    labelEn: '7 - Overweight',
    descTr: 'Kaburgaları hissetmek için belirgin baskı gerekir. Bel kıvrımı kaybolmuştur, karın hattı düzleşmiştir.',
    descEn: 'Ribs difficult to palpate due to heavy fat cover. Noticeable fat deposits over lumbar area.',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    status: 'overweight'
  },
  8: {
    category: 'obese',
    labelTr: '8 - Obez',
    labelEn: '8 - Obese',
    descTr: 'Kaburgalar hissedilemez. Göğüs kafesi, bel ve kuyruk sokumunda belirgin yağ yastıkları vardır.',
    descEn: 'Ribs extremely difficult to feel under thick layer of fat. Waist absent, abdominal distention.',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    status: 'obese'
  },
  9: {
    category: 'severely_obese',
    labelTr: '9 - İleri Derece Morbid Obez',
    labelEn: '9 - Severely Obese',
    descTr: 'Boyun, sırt, uzuvlar ve karında aşırı yağ kütlesi. Eklem ve kardiyovasküler sistem üzerinde yüksek klinik risk.',
    descEn: 'Massive fat deposits over thorax, spine, and neck. High clinical risk of cardiac and orthopedic distress.',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    status: 'obese'
  }
} as const;

export function PetBcsCalculator({ tenant, lang = 'tr' }: PetBcsCalculatorProps) {
  const [petType, setPetType] = useState<PetType>('dog');
  const [weightKg, setWeightKg] = useState<number>(14);
  const [bcsScore, setBcsScore] = useState<number>(5);
  const [lifestyle, setLifestyle] = useState<LifestyleStatus>('neutered_adult');

  const bcsInfo = BCS_DESCRIPTIONS[bcsScore as keyof typeof BCS_DESCRIPTIONS];

  // Clinical calculation: RER = 70 * (weightKg ^ 0.75)
  const calculation = useMemo(() => {
    const validWeight = Math.max(0.5, Math.min(100, weightKg));
    const rer = 70 * Math.pow(validWeight, 0.75);

    // Multipliers based on veterinary nutrition standards
    let factor = 1.6;
    if (petType === 'cat') {
      switch (lifestyle) {
        case 'neutered_adult': factor = 1.2; break;
        case 'intact_adult': factor = 1.4; break;
        case 'weight_loss': factor = 0.8; break;
        case 'senior': factor = 1.1; break;
        case 'young': factor = 2.2; break;
      }
    } else {
      switch (lifestyle) {
        case 'neutered_adult': factor = 1.6; break;
        case 'intact_adult': factor = 1.8; break;
        case 'weight_loss': factor = 1.0; break;
        case 'senior': factor = 1.4; break;
        case 'young': factor = 2.8; break;
      }
    }

    const mer = Math.round(rer * factor);

    // Ideal weight estimation: WSAVA suggests each 1 point above 5 is approx +10% over ideal body weight
    let idealWeight = validWeight;
    if (bcsScore > 5) {
      idealWeight = validWeight / (1 + (bcsScore - 5) * 0.1);
    } else if (bcsScore < 5) {
      idealWeight = validWeight / (1 - (5 - bcsScore) * 0.1);
    }

    const weightDiff = validWeight - idealWeight;

    return {
      rer: Math.round(rer),
      mer,
      idealWeight: Number(idealWeight.toFixed(1)),
      weightDiff: Number(weightDiff.toFixed(1)),
    };
  }, [weightKg, bcsScore, petType, lifestyle]);

  const whatsappInquiryUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba ${tenant.name}, evcil hayvanım için Vücut Kondisyon Skoru (BCS) hesapladım:\nTür: ${petType === 'dog' ? 'Köpek' : 'Kedi'}\nMevcut Kilo: ${weightKg} kg\nSeçilen BCS: ${bcsScore}/9 (${bcsInfo.labelTr})\nHesaplanan İdeal Kilo: ${calculation.idealWeight} kg\nGünlük Kalori: ${calculation.mer} kcal\nKliniğinizden veteriner diyet maması ve beslenme danışmanlığı hakkında bilgi alabilir miyim?`
  )}`;

  return (
    <section id="bcs-calculator" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>{lang === 'tr' ? 'WSAVA Standartlarında Klinik Beslenme' : 'WSAVA Clinical Nutrition Standards'}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            {lang === 'tr' ? 'Vücut Kondisyon Skoru (BCS) & Günlük Kalori' : 'Body Condition Score & Daily Calorie Calculator'}
          </h2>
          <p className="mt-4 text-base text-slate-600">
            {lang === 'tr'
              ? 'Dostunuzun ideal kilosunu ve günlük alması gereken net metabolik kalori (kcal) miktarını bilimsel formülle öğrenin.'
              : 'Calculate your pet’s ideal weight target and exact metabolic energy requirement (kcal/day) based on WSAVA clinical standards.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Input Form & BCS Slider */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
            {/* Pet Type Select */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {lang === 'tr' ? '1. Can Dostunuzun Türü' : '1. Pet Species'}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPetType('dog');
                    if (weightKg < 5) setWeightKg(15);
                  }}
                  className={`flex items-center justify-center gap-3 p-3.5 rounded-xl border-2 font-semibold transition-all ${
                    petType === 'dog'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <span className="text-2xl">🐕</span>
                  <span>{lang === 'tr' ? 'Köpek' : 'Dog'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPetType('cat');
                    if (weightKg > 15) setWeightKg(4.5);
                  }}
                  className={`flex items-center justify-center gap-3 p-3.5 rounded-xl border-2 font-semibold transition-all ${
                    petType === 'cat'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <span className="text-2xl">🐈</span>
                  <span>{lang === 'tr' ? 'Kedi' : 'Cat'}</span>
                </button>
              </div>
            </div>

            {/* Weight Input & Lifestyle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  {lang === 'tr' ? '2. Mevcut Kilosu (kg)' : '2. Current Weight (kg)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0.5"
                    max="90"
                    step="0.1"
                    value={weightKg}
                    onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-slate-900 font-bold text-lg"
                  />
                  <span className="absolute right-4 top-3.5 text-sm font-semibold text-slate-400">KG</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  {lang === 'tr' ? '3. Yaşam Durumu & Aktivite' : '3. Life Stage & Activity'}
                </label>
                <select
                  value={lifestyle}
                  onChange={(e) => setLifestyle(e.target.value as LifestyleStatus)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-slate-800 font-medium text-sm"
                >
                  <option value="neutered_adult">{lang === 'tr' ? 'Kısırlaştırılmış Yetişkin (Standart)' : 'Neutered Adult'}</option>
                  <option value="intact_adult">{lang === 'tr' ? 'Kısırlaştırılmamış Yetişkin (Aktif)' : 'Intact Adult (Active)'}</option>
                  <option value="weight_loss">{lang === 'tr' ? 'Kilo Verme / Diyet Programı' : 'Weight Loss Diet Plan'}</option>
                  <option value="senior">{lang === 'tr' ? 'Yaşlı / Geriatrik (7+ Yaş)' : 'Senior (7+ years)'}</option>
                  <option value="young">{lang === 'tr' ? 'Yavru / Büyüme Çağında' : 'Puppy / Kitten'}</option>
                </select>
              </div>
            </div>

            {/* 9-Point WSAVA Slider */}
            <div className="mb-6 pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-bold text-slate-800">
                  {lang === 'tr' ? '4. Vücut Kondisyon Skoru (1 - 9 Arası Seçin)' : '4. Body Condition Score (1 - 9 WSAVA)'}
                </label>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${bcsInfo.badgeColor}`}>
                  {lang === 'tr' ? bcsInfo.labelTr : bcsInfo.labelEn}
                </span>
              </div>

              {/* Slider Track */}
              <input
                type="range"
                min="1"
                max="9"
                step="1"
                value={bcsScore}
                onChange={(e) => setBcsScore(parseInt(e.target.value))}
                className="w-full h-3 bg-gradient-to-r from-amber-300 via-emerald-400 to-rose-400 rounded-lg appearance-none cursor-pointer accent-emerald-700"
              />

              {/* Step Numbers */}
              <div className="flex justify-between text-xs font-bold text-slate-500 mt-2 px-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBcsScore(val)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      bcsScore === val
                        ? 'bg-slate-900 text-white font-extrabold shadow scale-110'
                        : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>

              {/* Description Card */}
              <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {lang === 'tr' ? bcsInfo.labelTr : bcsInfo.labelEn}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {lang === 'tr' ? bcsInfo.descTr : bcsInfo.descEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Results & Clinical Food Recommendation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-400">
                  {lang === 'tr' ? 'Bilimsel Beslenme Raporu' : 'Metabolic Nutritional Report'}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <span>{lifestyle}</span>
                </div>
              </div>

              {/* Daily Calorie Number */}
              <div className="py-6 text-center">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {lang === 'tr' ? 'Günlük Net Kalori İhtiyacı (MER)' : 'Daily Maintenance Energy (MER)'}
                </span>
                <div className="text-5xl font-black tracking-tight text-white mt-2">
                  {calculation.mer}
                  <span className="text-xl font-medium text-emerald-400 ml-2">kcal / gün</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  {lang === 'tr' 
                    ? `Bazal metabolizma (RER): ${calculation.rer} kcal`
                    : `Resting Energy Requirement (RER): ${calculation.rer} kcal`}
                </p>
              </div>

              {/* Ideal Weight Metric */}
              <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-700/80 bg-slate-800/40 rounded-xl px-4">
                <div>
                  <span className="text-xs text-slate-400 block">{lang === 'tr' ? 'Mevcut Kilo' : 'Current Weight'}</span>
                  <span className="text-xl font-bold text-white">{weightKg} kg</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">{lang === 'tr' ? 'Öngörülen İdeal Kilo' : 'Target Ideal Weight'}</span>
                  <span className="text-xl font-bold text-emerald-400">{calculation.idealWeight} kg</span>
                </div>
              </div>

              {/* Clinical Weight Assessment Badge */}
              <div className="mt-4">
                {bcsScore === 5 || bcsScore === 4 ? (
                  <div className="flex items-center gap-2 p-3 bg-emerald-950/60 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{lang === 'tr' ? 'Dostunuz ideal kiloda! Rutin koruyucu beslenmeye devam ediniz.' : 'Your pet is in ideal body condition! Maintain current routine.'}</span>
                  </div>
                ) : bcsScore > 5 ? (
                  <div className="flex items-center gap-2 p-3 bg-rose-950/60 border border-rose-500/30 rounded-xl text-rose-300 text-xs">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>
                      {lang === 'tr'
                        ? `Yaklaşık +%${(bcsScore - 5) * 10} fazla kilo tespit edildi (${calculation.weightDiff > 0 ? `+${calculation.weightDiff} kg` : ''}). Satiety/Diyet maması önerilir.`
                        : `Estimated +${(bcsScore - 5) * 10}% excess body fat detected. Low-calorie therapeutic diet recommended.`}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-amber-950/60 border border-amber-500/30 rounded-xl text-amber-300 text-xs">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>
                      {lang === 'tr'
                        ? 'İdeal kilonun altında. Yüksek sindirilebilirlikli enerji maması ve parazit taraması önerilir.'
                        : 'Underweight condition. High-calorie recovery diet and fecal parasite check advised.'}
                    </span>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Consult CTA */}
              <div className="mt-6 pt-4 border-t border-slate-700">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-md active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'tr' ? 'Hekimle Diyet Mamasını Değerlendir' : 'Consult Vet on WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
