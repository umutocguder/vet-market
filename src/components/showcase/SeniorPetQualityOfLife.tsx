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
import { Heart, Activity, CheckCircle2, AlertTriangle, MessageCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { ClinicTenant } from '@/lib/types';

interface SeniorPetQualityOfLifeProps {
  tenant: ClinicTenant;
  lang?: 'tr' | 'en';
}

interface ScaleParam {
  key: string;
  nameTr: string;
  nameEn: string;
  descTr: string;
  descEn: string;
}

const HHHHHMM_PARAMS: ScaleParam[] = [
  {
    key: 'hurt',
    nameTr: '1. Ağrı & Acı Düzeyi (Hurt)',
    nameEn: '1. Hurt / Pain Control',
    descTr: 'Ağrısı ilaçla kontrol edilebiliyor mu? Solunumu rahat mı (0 = Çok şiddetli ağrı, 10 = Tamamen ağrısız)?',
    descEn: 'Is pain adequately controlled? Can the pet breathe easily without distress?'
  },
  {
    key: 'hunger',
    nameTr: '2. İştah & Beslenme (Hunger)',
    nameEn: '2. Hunger / Nutrition',
    descTr: 'Kendi kendine mama yiyebiliyor mu? İştah açıcı veya elden besleme gerekiyor mu?',
    descEn: 'Is the pet eating well on their own, or is hand feeding/appetite stimulation required?'
  },
  {
    key: 'hydration',
    nameTr: '3. Sıvı Dengesi (Hydration)',
    nameEn: '3. Hydration',
    descTr: 'Yeterince su içiyor mu, derisi esnek mi, deri altı sıvı takviyesi gerekiyor mu?',
    descEn: 'Is the pet properly hydrated, or do they require subcutaneous fluids?'
  },
  {
    key: 'hygiene',
    nameTr: '4. Temizlik & Hijyen (Hygiene)',
    nameEn: '4. Hygiene',
    descTr: 'Kendi temizliğini yapabiliyor mu? Yatak yarası veya idrar/dışkı sızıntısı var mı?',
    descEn: 'Can the pet keep clean, or do they suffer from pressure sores and incontinence?'
  },
  {
    key: 'happiness',
    nameTr: '5. Mutluluk & İletişim (Happiness)',
    nameEn: '5. Happiness',
    descTr: 'Kuyruk sallıyor mu, aileyle vakit geçiriyor mu, oyuncaklarına ilgi duyuyor mu?',
    descEn: 'Does the pet interact happily with family, wag their tail, and purr/respond?'
  },
  {
    key: 'mobility',
    nameTr: '6. Hareketlilik (Mobility)',
    nameEn: '6. Mobility',
    descTr: 'Kendi başına ayağa kalkıp tuvalete gidebiliyor mu? Eklem sertliği ne düzeyde?',
    descEn: 'Can the pet stand, walk, and eliminate without stumbling or collapsing?'
  },
  {
    key: 'good_days',
    nameTr: '7. İyi Günler Skoru (More Good Days)',
    nameEn: '7. More Good Days Than Bad',
    descTr: 'Haftanın çoğunda neşeli ve enerjik mi (10 = Hemen her gün iyi, 0 = Neredeyse her gün acı dolu)?',
    descEn: 'Are the good days consistently outnumbering the bad days?'
  }
];

export function SeniorPetQualityOfLife({ tenant, lang = 'tr' }: SeniorPetQualityOfLifeProps) {
  const [scores, setScores] = useState<{ [key: string]: number }>({
    hurt: 7,
    hunger: 7,
    hydration: 8,
    hygiene: 8,
    happiness: 7,
    mobility: 6,
    good_days: 7,
  });

  const totalScore = useMemo(() => {
    return Object.values(scores).reduce((a, b) => a + b, 0);
  }, [scores]);

  const assessment = useMemo(() => {
    if (totalScore >= 50) {
      return {
        level: 'good',
        labelTr: 'Yüksek Yaşam Kalitesi (İyi Durumda)',
        labelEn: 'High Quality of Life (Comfortable)',
        descTr: 'Dostunuz konforlu ve huzurlu bir kıdemli yaşam sürüyor. Rutin ağrı takibi ve koruyucu takviyelerle desteklemeye devam ediniz.',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200'
      };
    } else if (totalScore >= 35) {
      return {
        level: 'moderate',
        labelTr: 'Kabul Edilebilir / Palyatif Destek Gerekli',
        labelEn: 'Acceptable / Palliative Support Advised',
        descTr: 'Yaşam kalitesi sınırda. Hekimimizle ağrı kesici doz ayarlaması, eklem lazer terapisi veya özel geriatri diyeti planlanmalıdır.',
        color: 'text-amber-800 bg-amber-50 border-amber-200'
      };
    } else {
      return {
        level: 'critical',
        labelTr: 'Kritik Düşük Yaşam Kalitesi (Acil Konsültasyon)',
        labelEn: 'Compromised Quality of Life (Urgent Care)',
        descTr: 'Dostunuz ciddi fiziksel veya ruhsal sıkıntı yaşıyor olabilir. Lütfen acilen palyatif hekimimizle detaylı bir yaşam kalitesi görüşmesi yapınız.',
        color: 'text-rose-800 bg-rose-50 border-rose-300'
      };
    }
  }, [totalScore]);

  const updateScore = (key: string, val: number) => {
    setScores(prev => ({ ...prev, [key]: val }));
  };

  const whatsappConsultUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba ${tenant.name}, kıdemli evcil dostum için Yaşam Kalitesi (HHHHHMM) Değerlendirmesi yaptım:\nToplam Puan: ${totalScore} / 70 (${assessment.labelTr})\nHekiminizle ağrı yönetimi ve palyatif bakım randevusu oluşturmak istiyorum.`
  )}`;

  return (
    <section id="senior-quality-of-life" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200 mb-3">
            <Heart className="w-3.5 h-3.5 text-purple-600" />
            <span>{lang === 'tr' ? 'Geriatri & Palyatif Bakım Standartları (HHHHHMM Skalası)' : 'Geriatric & Palliative Scale (HHHHHMM)'}</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            {lang === 'tr' ? 'Kıdemli & Yaşlı Dostlarımız İçin Yaşam Kalitesi Testi' : 'Senior Pet Quality of Life (QoL) Assessment'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {lang === 'tr'
              ? 'Dr. Alice Villalobos tarafından geliştirilen uluslararası veteriner skalasıyla yaşlı veya kronik rahatsızlığı olan dostunuzun konforunu puanlayın.'
              : 'Evaluate your aging or chronically ill companion’s objective daily comfort with the international veterinary HHHHHMM palliative scale.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sliders List */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-5">
              {HHHHHMM_PARAMS.map((p) => {
                const val = scores[p.key] || 5;
                return (
                  <div key={p.key} className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-bold text-slate-900">
                        {lang === 'tr' ? p.nameTr : p.nameEn}
                      </label>
                      <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-purple-100 text-purple-900 border border-purple-200">
                        {val} / 10
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mb-2">
                      {lang === 'tr' ? p.descTr : p.descEn}
                    </p>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="1"
                      value={val}
                      onChange={(e) => updateScore(p.key, parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Results Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 sticky top-24">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 block">
              {lang === 'tr' ? 'Palyatif Yaşam Skoru' : 'Palliative Comfort Score'}
            </span>

            <div className="text-center py-4 bg-purple-50/70 border border-purple-200 rounded-2xl">
              <div className="text-5xl font-black text-purple-950">
                {totalScore}
                <span className="text-lg font-semibold text-purple-700 ml-1.5">/ 70</span>
              </div>
              <span className="text-xs text-purple-700 font-semibold block mt-1">
                {lang === 'tr' ? 'Uluslararası Veteriner Eşik Değeri: 35+' : 'Clinical Threshold: 35+'}
              </span>
            </div>

            <div className={`p-4 rounded-2xl border ${assessment.color} space-y-1`}>
              <h4 className="text-sm font-bold">{assessment.labelTr}</h4>
              <p className="text-xs leading-relaxed">{assessment.descTr}</p>
            </div>

            <div className="space-y-2 pt-2">
              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'tr' ? 'Hekimle Yaşam Kalitesini Değerlendir' : 'Consult Geriatric Vet on WhatsApp'}</span>
              </a>
              <p className="text-[11px] text-center text-slate-400">
                {lang === 'tr' 
                  ? '35 puanın üzerindeki skorlar destekleyici palyatif bakımla kabul edilebilir konforu gösterir.'
                  : 'Scores over 35 generally represent an acceptable quality of life with supportive pain care.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
