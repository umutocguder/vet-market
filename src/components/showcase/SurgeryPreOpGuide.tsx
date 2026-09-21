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
import { ShieldCheck, Clock, AlertCircle, CheckSquare, Square, HeartPulse, Stethoscope, MessageCircle } from 'lucide-react';
import { ClinicTenant } from '@/lib/types';

interface SurgeryPreOpGuideProps {
  tenant: ClinicTenant;
  lang?: 'tr' | 'en';
}

export function SurgeryPreOpGuide({ tenant, lang = 'tr' }: SurgeryPreOpGuideProps) {
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
  const [petName, setPetName] = useState('');

  const checklistItems = [
    {
      id: 'fasting_food',
      labelTr: 'Operasyondan 12 saat önce mama kesildi (Mide tamamen boş)',
      labelEn: 'Withhold food for 12 hours prior to scheduled surgery (Empty stomach)',
      descTr: 'Anestezi indüksiyonu sırasında kusma ve aspirasyon pnömonisini önlemek için hayati önem taşır.',
      descEn: 'Crucial to prevent vomiting and aspiration pneumonia during anesthetic induction.',
      required: true
    },
    {
      id: 'fasting_water',
      labelTr: 'Operasyondan 3-4 saat önce su kısıtlandı',
      labelEn: 'Withhold water 3-4 hours prior to clinical intake',
      descTr: 'Aşırı sıvı birikimini engellerken hastanın susuz kalmasını önleyecek güvenli denge.',
      descEn: 'Balances adequate hydration while avoiding fluid reflux.',
      required: true
    },
    {
      id: 'blood_screen',
      labelTr: 'Pre-anestezik kan tahlili (Karaciğer & Böbrek) onayı',
      labelEn: 'Pre-anesthetic bloodwork screening (Hepatic & Renal profiles)',
      descTr: 'Anestezi ilaçlarının güvenli metabolize edilip atılabildiğini biyokimya ile teyit ederiz.',
      descEn: 'Confirms vital organ capacity to safely metabolize and eliminate anesthetic agents.',
      required: true
    },
    {
      id: 'medication_history',
      labelTr: 'Kullanılan kronik ilaçlar ve takviyeler hekime bildirildi',
      labelEn: 'Disclose all current chronic medications, allergy history, and supplements',
      descTr: 'Kan sulandırıcı, NSAID veya kortikosteroidler operasyon protokolünü doğrudan etkiler.',
      descEn: 'Anti-inflammatory or cardiac medications may alter surgical drug regimens.',
      required: true
    },
    {
      id: 'carrier_leash',
      labelTr: 'Güvenli kedi taşıma çantası (box) veya göğüs tasması ile kliniğe ulaşım',
      labelEn: 'Arrival in a secure pet carrier or strong harness & leash',
      descTr: 'Klinik girişindeki olası stres ve kaçma risklerine karşı dostlarımızın güvenliği.',
      descEn: 'Prevents stress and flight risks during hospital arrival.',
      required: false
    }
  ];

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const allRequiredChecked = checklistItems.filter(i => i.required).every(i => checkedItems[i.id]);

  const confirmWhatsAppUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba ${tenant.name} Cerrahi Ekibi,\nOperasyon Öncesi Hazırlık Checklist'ini tamamladım:\nHasta Adı: ${petName || 'Evcil Dostum'}\n- 12 Saat Mama Açlığı: ${checkedItems['fasting_food'] ? 'EVET (Tamam)' : 'HAYIR'}\n- Su Kısıtlaması: ${checkedItems['fasting_water'] ? 'EVET' : 'HAYIR'}\n- Pre-Anestezik Kan Tahlili Onayı: ${checkedItems['blood_screen'] ? 'EVET (Onaylıyorum)' : 'HAYIR'}\nRandevu saatimizde klinikte olacağız.`
  )}`;

  return (
    <section id="surgery-guide" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200 mb-3">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>{lang === 'tr' ? 'Cerrahi Güvenlik & İzofluran Gaz Anestezi Protokolü' : 'Surgical Safety & Anesthesia Protocol'}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            {lang === 'tr' ? 'Operasyon Öncesi Hazırlık & Bilgilendirme' : 'Pre-Operative Preparation & Safety Checklist'}
          </h2>
          <p className="mt-4 text-base text-slate-600">
            {lang === 'tr'
              ? 'Dostunuzun kısırlaştırma, detertraj veya cerrahi operasyonunun sıfır riskle ve konforla geçmesi için ameliyat öncesi adımları kontrol edin.'
              : 'Review essential pre-operative fasting rules and digital safety guidelines before your scheduled clinical surgery.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Fasting Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === 'tr' ? '12 Saat Kesin Açlık' : '12-Hour Food Fast'}
                  </h3>
                  <p className="text-xs text-slate-500">{lang === 'tr' ? 'Mama, ödül ve atıştırmalık yasaktır' : 'No dry food, treats or supplements'}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'tr'
                  ? 'Anestezi refleksleri baskılar. Midede kalan katı besinler geri gelerek hava yolunu tıkayabilir. Ameliyattan önceki akşam 22:00’dan itibaren mama kabını kaldırınız.'
                  : 'Anesthesia suppresses airway protective reflexes. Empty gastric contents prevent regurgitation and aspiration.'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === 'tr' ? 'Pre-Op Biyokimya & Hemogram' : 'Pre-Anesthetic Blood Panel'}
                  </h3>
                  <p className="text-xs text-slate-500">{lang === 'tr' ? 'Karaciğer (ALT) & Böbrek (BUN/CREA)' : 'Hepatic & Renal Safety'}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'tr'
                  ? 'Görünürde çok sağlıklı olan bir hastada dahi gizli organ disfonksiyonu olabilir. 15 dakikalık hızlı kan panelimizle anestezi ilaçlarının güvenliğini kanıtlarız.'
                  : 'Screening vital organ enzyme levels ensures medications are metabolized cleanly without unexpected complications.'}
              </p>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h4 className="text-sm font-bold text-emerald-950">
                  {lang === 'tr' ? 'İzofluran Gaz Anestezi & Multimonitörizasyon' : 'Isoflurane Gas Anesthesia & Monitoring'}
                </h4>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                {lang === 'tr'
                  ? 'Kliniğimizde insan hastaneleri standartlarında gaz anestezisi, EKG, SpO2 (Oksijen satürasyonu) ve kapnografi ile anlık yaşamsal fonksiyon takibi yapılır.'
                  : 'All surgical procedures utilize human-grade precision vaporizers with continuous ECG, pulse oximetry, and temperature control.'}
              </p>
            </div>
          </div>

          {/* Interactive Digital Checklist */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {lang === 'tr' ? 'Operasyon Öncesi Onay Checklisti' : 'Digital Pre-Op Intake Checklist'}
                </h3>
                <p className="text-xs text-slate-500">
                  {lang === 'tr' ? 'Randevunuza gelmeden önce lütfen maddeleri teyit edin' : 'Please check off all items before hospital admission'}
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-white border border-slate-300 rounded-lg text-slate-700">
                {Object.values(checkedItems).filter(Boolean).length} / {checklistItems.length}
              </span>
            </div>

            {/* Pet Name Input */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {lang === 'tr' ? 'Hasta (Evcil Hayvan) Adı' : 'Patient Name'}
              </label>
              <input
                type="text"
                placeholder={lang === 'tr' ? 'Örn: Pamuk, Limon, Bella' : 'e.g. Bella, Max'}
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm text-slate-900 bg-white"
              />
            </div>

            {/* Checkbox Items */}
            <div className="space-y-3 mb-6">
              {checklistItems.map((item) => {
                const isChecked = !!checkedItems[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                      isChecked
                        ? 'bg-sky-50 border-sky-300 text-sky-950 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-sky-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">
                          {lang === 'tr' ? item.labelTr : item.labelEn}
                        </span>
                        {item.required && (
                          <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                            {lang === 'tr' ? 'Zorunlu' : 'Required'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {lang === 'tr' ? item.descTr : item.descEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Confirmation CTA */}
            <div className="pt-4 border-t border-slate-200">
              <a
                href={confirmWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm transition-all shadow ${
                  allRequiredChecked
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer active:scale-95'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-80'
                }`}
                onClick={(e) => {
                  if (!allRequiredChecked) {
                    e.preventDefault();
                    alert(lang === 'tr' ? 'Lütfen tüm zorunlu cerrahi hazırlık maddelerini işaretleyiniz.' : 'Please confirm all required safety items.');
                  }
                }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === 'tr'
                    ? 'Cerrahi Ekibe WhatsApp ile Hazırlık Onayı İlet'
                    : 'Send Pre-Op Confirmation to Surgical Team'}
                </span>
              </a>
              <p className="text-center text-[11px] text-slate-500 mt-2">
                {lang === 'tr'
                  ? 'Zorunlu maddeler onaylandığında kliniğimizin cerrahi operasyon protokolüne hazır kabul edilirsiniz.'
                  : 'Confirming all required items prepares our hospital team for immediate seamless intake.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
