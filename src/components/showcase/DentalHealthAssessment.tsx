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
import { Sparkles, AlertCircle, CheckCircle2, ShieldCheck, HeartPulse, Stethoscope, Calendar, ArrowRight } from 'lucide-react';
import { ClinicTenant } from '@/lib/types';

interface DentalHealthAssessmentProps {
  tenant: ClinicTenant;
  onOpenBooking: () => void;
  lang?: 'tr' | 'en';
}

const PERIODONTAL_STAGES = [
  {
    stage: 1,
    nameTr: 'Evre 1: Erken Gingivitis',
    nameEn: 'Stage 1: Early Gingivitis',
    badge: 'Geri Dönüşümlü',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    signsTr: 'Diş eti kenarında hafif kırmızılık, hafif ağız kokusu başlangıcı. Henüz kemik kaybı yoktur.',
    signsEn: 'Mild gingival inflammation, slight halitosis. Zero alveolar bone loss.',
    treatmentTr: 'Ultrasonik detertraj (diş taşı temizliği) ve evde diş fırçalama ile %100 eski sağlığına döner.',
    systemicRiskTr: 'Düşük risk. Rutin bakım yeterlidir.'
  },
  {
    stage: 2,
    nameTr: 'Evre 2: Erken Periodontitis',
    nameEn: 'Stage 2: Early Periodontitis',
    badge: 'Hafif Doku Hasarı',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    signsTr: 'Diş yüzeyinde sertleşmiş sarı tartar, diş eti çekilmesi (<%25), belirgin ağız kokusu.',
    signsEn: 'Subgingival calculus accumulation, <25% attachment loss, persistent odor.',
    treatmentTr: 'Subgingival küretaj, ultrasonik kavitasyon ve florür cilalama (polishing).',
    systemicRiskTr: 'Diş eti kanaması başladığından bakteriler dolaşıma katılmaya başlar.'
  },
  {
    stage: 3,
    nameTr: 'Evre 3: Orta Derece Periodontitis',
    nameEn: 'Stage 3: Moderate Periodontitis',
    badge: 'Ciddi Kemik Kaybı',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    signsTr: 'Koyu kahverengi kalın tartar kalkanı, diş eti çekilmesi (%25-%50), çiğnerken ağrı, mama yerken başı eğme.',
    signsEn: '25-50% bone attachment loss, deep periodontal pockets, oral discomfort while eating.',
    treatmentTr: 'Derin temizlik, diş kökü düzleştirmesi ve kurtarılamayacak köklerde cerrahi çekim.',
    systemicRiskTr: 'Orta-Yüksek risk. Kronik bakteriyemi böbrek glomerulonefritini tetikler.'
  },
  {
    stage: 4,
    nameTr: 'Evre 4: İleri Periodontitis',
    nameEn: 'Stage 4: Advanced Periodontitis',
    badge: 'Kritik Organ Riski',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    signsTr: 'Şiddetli kemik kaybı (>%50), sallanan veya düşen dişler, pürülan apse, ağızdan kanlı salya akışı.',
    signsEn: '>50% alveolar bone loss, tooth mobility, purulent discharge, severe chronic pain.',
    treatmentTr: 'Acil operasyon: Hasarlı dişlerin cerrahi ekstraksiyonu (çekimi) ve sistemik antibiyoterapi.',
    systemicRiskTr: 'Yüksek risk! Ağız bakterileri doğrudan kalp kapakçıklarına (endokardit) ve karaciğere yerleşir.'
  }
];

export function DentalHealthAssessment({ tenant, onOpenBooking, lang = 'tr' }: DentalHealthAssessmentProps) {
  const [selectedStage, setSelectedStage] = useState(1);
  const currentStage = PERIODONTAL_STAGES[selectedStage - 1];

  return (
    <section id="dental-health" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800 border border-teal-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'tr' ? 'Ağız & Diş Sağlığı ve Sistemik Koruma' : 'Veterinary Dental & Periodontal Care'}</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            {lang === 'tr' ? 'Ağız Kokusu & 4-Evreli Periodontal Hastalık Taraması' : '4-Stage Periodontal Disease Assessment'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {lang === 'tr'
              ? '3 yaş üzeri kedi ve köpeklerin %80’inde diş ve diş eti hastalığı mevcuttur. Tartarın kalbe ve böbreğe zarar vermesini önleyin.'
              : 'Periodontal disease affects 80% of pets by age 3. Untreated bacteria can spread systemically to the heart and kidneys.'}
          </p>
        </div>

        {/* Interactive Stage Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto mb-8">
          {PERIODONTAL_STAGES.map((st) => (
            <button
              key={st.stage}
              type="button"
              onClick={() => setSelectedStage(st.stage)}
              className={`p-4 rounded-2xl border-2 text-left transition-all ${
                selectedStage === st.stage
                  ? 'border-teal-600 bg-teal-50 shadow-md scale-102'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50'
              }`}
            >
              <span className="text-xs font-black text-teal-800 block">EVRE {st.stage}</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block">
                {lang === 'tr' ? st.nameTr.split(':')[1] : st.nameEn.split(':')[1]}
              </span>
              <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.badgeColor}`}>
                {st.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Stage Detail Card */}
        <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Klinik Tanı & Belirtiler</span>
              <h3 className="text-2xl font-black text-slate-900 mt-0.5">
                {lang === 'tr' ? currentStage.nameTr : currentStage.nameEn}
              </h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-black border ${currentStage.badgeColor}`}>
              {currentStage.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-slate-200 text-xs">
            <div className="space-y-1.5">
              <span className="font-bold text-slate-900 block text-sm">Gözlemlenen Belirtiler:</span>
              <p className="text-slate-600 leading-relaxed">
                {lang === 'tr' ? currentStage.signsTr : currentStage.signsEn}
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-slate-900 block text-sm">Gerekli Klinik Müdahale:</span>
              <p className="text-slate-600 leading-relaxed">
                {currentStage.treatmentTr}
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-rose-700 block text-sm">Sistemik Organ Riski:</span>
              <p className="text-rose-900/80 leading-relaxed">
                {currentStage.systemicRiskTr}
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              <p className="font-semibold text-slate-700">Ultrasonik Detertraj & Polishing Uygulaması</p>
              <p>İzofluran gaz anestezisi altında acısız ve güvenli ağız hijyeni sağlanır.</p>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Diş Sağlığı Muayenesi & Randevu Al</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
