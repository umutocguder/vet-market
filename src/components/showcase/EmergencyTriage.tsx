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
import { ClinicTenant, TriageSymptom } from '@/lib/types';
import { ShieldAlert, PhoneCall, AlertTriangle, CheckCircle2, ArrowRight, Activity } from 'lucide-react';

interface EmergencyTriageProps {
  clinic: ClinicTenant;
}

const DEFAULT_TRIAGE: TriageSymptom[] = [
  {
    id: 'tri-1',
    title: 'Sürekli Kusma veya Karın Şişliği',
    severity: 'critical',
    guidance: 'Özellikle köpeklerde mide torsiyonu (GDV) veya yabancı cisim tıkanıklığı dakikalar içinde ölümcül olabilir.',
    immediateAction: 'Su ve mama vermeyin. Kliniğe hareket ederken bizi yoldan arayarak haber verin.'
  },
  {
    id: 'tri-2',
    title: 'Yüksekten Düşme veya Trafik Kazası',
    severity: 'critical',
    guidance: 'Kedilerde yüksekten düşmelerde diyafram fıtığı ve iç kanama dışarıdan hiçbir yara olmadan gelişebilir.',
    immediateAction: 'Dostumuzu düz ve sert bir zemine yatırarak, boyun ve omurgasını bükmeden acile getirin.'
  },
  {
    id: 'tri-3',
    title: 'Hızlı & Kesik Nefes / Dilde Morarma',
    severity: 'critical',
    guidance: 'Dilde morarma (siyanoz) veya hırıltılı nefes, akciğer ödemi veya kalp yetmezliği acilidir.',
    immediateAction: 'Stres yaratmadan doğrudan kliniğimizin oksijen kabinine getirilmesi gerekmektedir.'
  },
  {
    id: 'tri-4',
    title: 'Toksik Madde veya Zehir Yutma',
    severity: 'high',
    guidance: 'Çikolata, zambak, parasetamol, antifriz veya böcek ilacı teması organ yetmezliği yapabilir.',
    immediateAction: 'Kusturmaya çalışmayın. Yuttuğu maddenin ambalajını veya fotoğrafını yanınıza alıp hemen gelin.'
  }
];

export const EmergencyTriage: React.FC<EmergencyTriageProps> = ({ clinic }) => {
  const symptoms = clinic.triageSymptoms && clinic.triageSymptoms.length > 0
    ? clinic.triageSymptoms
    : DEFAULT_TRIAGE;

  const [selectedSymptom, setSelectedSymptom] = useState<TriageSymptom>(symptoms[0]);

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-rose-50/70 via-white to-slate-50 border-b border-rose-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-200 shadow-sm">
            <ShieldAlert className="w-4 h-4 text-rose-600 animate-pulse" />
            <span>7/24 Acil & Hızlı Triaj Rehberi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Durum Acil mi? Ne Yapmalısınız?
          </h2>
          <p className="text-base text-slate-600">
            Dostunuzda aşağıdaki belirtilerden biri varsa vakit kaybetmeyin. Nöbetçi ekibimiz klinikte müdahaleye hazırdır.
          </p>
        </div>

        {/* Interactive Triage Component */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Symptoms List (Left) */}
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Belirtiyi Seçin:
            </p>
            {symptoms.map((item) => {
              const isSelected = selectedSymptom.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedSymptom(item)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-white border-rose-400 shadow-lg shadow-rose-500/10 ring-2 ring-rose-500/20 translate-x-1'
                      : 'bg-white/80 hover:bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      item.severity === 'critical' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">{item.title}</h4>
                      <span className={`text-[11px] font-extrabold uppercase ${
                        item.severity === 'critical' ? 'text-rose-600' : 'text-amber-600'
                      }`}>
                        {item.severity === 'critical' ? 'Kritik Acil • Derhal Müdahale' : 'Yüksek Öncelik'}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className={`w-5 h-5 transition-transform ${
                    isSelected ? 'text-rose-600 translate-x-1' : 'text-slate-300'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Actionable Advice Box (Right) */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-rose-200 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-rose-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700">İlk Müdahale Protokolü</span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-600 text-white">
                  Acil Nöbetçi Hattı
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                  {selectedSymptom.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedSymptom.guidance}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 space-y-1 text-xs sm:text-sm">
                <strong className="block font-bold text-amber-950 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Şu An Ne Yapmalısınız?</span>
                </strong>
                <p className="leading-relaxed text-amber-900/90">{selectedSymptom.immediateAction}</p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${clinic.emergencyPhone}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-black text-white bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/30 transition active:scale-95"
                >
                  <PhoneCall className="w-5 h-5 animate-bounce" />
                  <span>Acil Nöbetçiyi Ara: {clinic.emergencyPhone}</span>
                </a>

                <a
                  href={`https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(`ACİL DURUM: ${selectedSymptom.title} şikayetiyle yola çıkıyoruz, lütfen hazırlık yapınız.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition text-sm"
                >
                  <span>WhatsApp’a Bildir</span>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
