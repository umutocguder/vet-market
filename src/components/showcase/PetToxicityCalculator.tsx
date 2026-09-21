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
import { 
  AlertTriangle, Phone, ShieldAlert, HeartPulse, 
  Flame, Search, CheckCircle2, Skull, Info, MessageCircle, ArrowRight 
} from 'lucide-react';
import { ClinicTenant, ChocolateType, ToxicityRiskLevel } from '@/lib/types';

interface PetToxicityCalculatorProps {
  tenant: ClinicTenant;
  lang?: 'tr' | 'en';
}

const COMMON_HOUSEHOLD_TOXINS = [
  {
    id: 'lilies',
    nameTr: 'Zambak & Lilyum Çiçekleri',
    nameEn: 'Lilies (Lilium & Hemerocallis)',
    target: 'Kediler (Çok Yüksek Ölümcül)',
    category: 'Bitki',
    severity: 'fatal',
    descTr: 'Bir tek yaprak veya polen yalamak dahi kedilerde 24-48 saat içinde geri dönüşsüz akut böbrek yetmezliği yapar.',
    descEn: 'Even a small amount of pollen or leaf ingestion causes fatal acute kidney failure in cats within 24-48 hours.',
    actionTr: 'Acilen kliniğimize gelin, dakikalar hayati önemdedir.'
  },
  {
    id: 'paracetamol',
    nameTr: 'Parasetamol (Parol, Minoset vb.)',
    nameEn: 'Acetaminophen / Paracetamol',
    target: 'Kediler & Köpekler',
    category: 'İlaç',
    severity: 'fatal',
    descTr: 'Kedilerde parasetamolü parçalayacak karaciğer enzimi yoktur. Alyuvarları yıkar ve morarma/boğulmaya yol açar.',
    descEn: 'Extremely toxic to cats causing fatal methemoglobinemia and acute hepatic necrosis.',
    actionTr: 'Asla insan ağrı kesicisi vermeyiniz. Hemen acil hattımızı arayın.'
  },
  {
    id: 'xylitol',
    nameTr: 'Ksilitol (Şekersiz Sakız & Tatlandırıcı)',
    nameEn: 'Xylitol (Artificial Sweetener)',
    target: 'Köpekler',
    category: 'Gıda',
    severity: 'severe',
    descTr: 'Köpeklerde masif insülin salgısına yol açarak kan şekerini sıfırlar (şok, koma) ve akut karaciğer yetmezliği yapar.',
    descEn: 'Causes massive insulin surge in canines, leading to severe hypoglycemia and acute liver failure.',
    actionTr: '1 adet sakız dahi küçük köpeklerde şok yapabilir. Acil glukoz takviyesi gerekir.'
  },
  {
    id: 'grapes',
    nameTr: 'Üzüm & Kuru Üzüm',
    nameEn: 'Grapes & Raisins',
    target: 'Köpekler & Kediler',
    category: 'Gıda',
    severity: 'severe',
    descTr: 'Tartarik asit içeriği nedeniyle doza bakılmaksızın köpeklerde ani böbrek hasarına yol açabilir.',
    descEn: 'Can trigger sudden idiosyncratic acute renal failure even in small quantities.',
    actionTr: 'Kusturma ve aktif kömür tedavisi için hemen kliniğe ulaşın.'
  },
  {
    id: 'onion_garlic',
    nameTr: 'Soğan & Sarımsak (Tiyosülfat)',
    nameEn: 'Onion & Garlic (Thiosulfate)',
    target: 'Kedi & Köpek',
    category: 'Gıda',
    severity: 'moderate',
    descTr: 'Pişmiş veya çiğ soğan alyuvar membranını parçalayarak kansızlığa (Heinz Body anemisi) neden olur.',
    descEn: 'Causes oxidative damage to red blood cells, resulting in hemolytic anemia.',
    actionTr: 'Hemogram ve eritrosit sayımı kontrolü yapılmalıdır.'
  }
];

export function PetToxicityCalculator({ tenant, lang = 'tr' }: PetToxicityCalculatorProps) {
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog');
  const [weightKg, setWeightKg] = useState<number>(12);
  const [chocolateType, setChocolateType] = useState<ChocolateType>('milk');
  const [amountGrams, setAmountGrams] = useState<number>(50);
  const [searchTerm, setSearchTerm] = useState('');

  // Theobromine mg per gram of chocolate
  const theobromineFactor = useMemo(() => {
    switch (chocolateType) {
      case 'white': return 0.1;
      case 'milk': return 2.3;
      case 'dark': return 6.0;
      case 'cocoa_powder': return 16.0;
      default: return 2.3;
    }
  }, [chocolateType]);

  const calculation = useMemo(() => {
    const validWeight = Math.max(0.5, weightKg);
    const totalTheobromineMg = amountGrams * theobromineFactor;
    const mgPerKg = totalTheobromineMg / validWeight;

    let riskLevel: ToxicityRiskLevel = 'safe';
    let labelTr = 'Düşük Risk / Güvenli Aralık';
    let labelEn = 'Low Risk / Safe Zone';
    let adviceTr = 'Hayati tehlike beklenmez. Hafif sindirim hassasiyeti (mide bulantısı) olabilir. Dostunuzu gözlemleyiniz.';
    let adviceEn = 'Minimal toxicity anticipated. Mild gastrointestinal upset possible. Monitor at home.';
    let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';

    if (mgPerKg >= 60) {
      riskLevel = 'fatal';
      labelTr = '🚨 ACİL HAYATİ TEHLİKE / ÖLÜMCÜL RİSK';
      labelEn = '🚨 CRITICAL EMERGENCY / FATAL RISK';
      adviceTr = 'Doz kalp ritim bozukluğu, kasılma nöbetleri ve koma riski taşır! Vakit kaybetmeden 7/24 acil servisimize yola çıkınız. Evde tuzla kusturmaya ÇALIŞMAYIN.';
      adviceEn = 'Severe toxicity capable of causing cardiac arrhythmia, seizures, and death. Rush to our 24/7 ICU immediately.';
      badgeColor = 'bg-rose-600 text-white border-rose-700 animate-pulse';
    } else if (mgPerKg >= 40) {
      riskLevel = 'severe';
      labelTr = 'Ciddi Nörotoksisite Riski';
      labelEn = 'Severe Neurotoxicity Risk';
      adviceTr = 'Titreme, aşırı heyecan, nabız yüksekliği ve kasılmalar görülebilir. Damar içi serum ve aktif kömür müdahalesi gerekir.';
      adviceEn = 'Tremors, seizures, and tachycardia risk. Requires intravenous fluids and supportive hospitalization.';
      badgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
    } else if (mgPerKg >= 20) {
      riskLevel = 'moderate';
      labelTr = 'Orta Derece Kardiyotoksisite Riski';
      labelEn = 'Moderate Cardiotoxicity Risk';
      adviceTr = 'Taşikardi (hızlı kalp atışı), aşırı susama, idrara çıkma ve kusma beklenir. Hekim değerlendirmesi önerilir.';
      adviceEn = 'Panting, restlessness, and elevated heart rate likely. Veterinary examination strongly advised.';
      badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
    } else if (mgPerKg >= 10) {
      riskLevel = 'mild';
      labelTr = 'Hafif Toksisite / Sindirim Riski';
      labelEn = 'Mild Gastrointestinal Risk';
      adviceTr = 'Kusma, ishal ve huzursuzluk gözlenebilir. Yağ içeriği pankreatiti tetikleyebilir.';
      adviceEn = 'Mild nausea, vomiting, or diarrhea possible. Monitor closely.';
      badgeColor = 'bg-amber-50 text-amber-700 border-amber-200';
    }

    return {
      totalTheobromineMg: Math.round(totalTheobromineMg),
      mgPerKg: Number(mgPerKg.toFixed(1)),
      riskLevel,
      labelTr,
      labelEn,
      adviceTr,
      adviceEn,
      badgeColor,
    };
  }, [weightKg, amountGrams, theobromineFactor]);

  const filteredToxins = useMemo(() => {
    if (!searchTerm.trim()) return COMMON_HOUSEHOLD_TOXINS;
    const term = searchTerm.toLowerCase();
    return COMMON_HOUSEHOLD_TOXINS.filter(
      t => t.nameTr.toLowerCase().includes(term) || t.nameEn.toLowerCase().includes(term) || t.category.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const emergencyWhatsAppUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `🚨 ACİL ZEHİRLENME BİLDİRİMİ!\n` +
    `Hasta: ${petType === 'dog' ? 'Köpek' : 'Kedi'} (${weightKg} kg)\n` +
    `Yenen Madde: ${chocolateType} Çikolata (${amountGrams} gram)\n` +
    `Hesaplanan Doz: ${calculation.mgPerKg} mg/kg (${calculation.labelTr})\n` +
    `Kliniğinize doğru yola çıkıyoruz, lütfen acil ekibinizi hazırlayınız.`
  )}`;

  return (
    <section id="toxicity-checker" className="py-16 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 mb-3">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>{lang === 'tr' ? '7/24 Acil Toksikoloji & Zehirlenme Rehberi' : 'Emergency Toxicology & Poison Calculator'}</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
            {lang === 'tr' ? 'Çikolata Toksisitesi & Zehirlenme Hesaplayıcı' : 'Chocolate Toxicity & Emergency Poison Checker'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            {lang === 'tr'
              ? 'Dostunuz yasak bir gıda mı tüketti? Kiloya göre net teobromin (mg/kg) zehir dozunu anında hesaplayın ve acil protokole erişin.'
              : 'Calculate exact mg/kg theobromine exposure and determine life-threatening emergency thresholds.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Chocolate Calculator Form */}
          <div className="lg:col-span-7 bg-slate-950/80 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
              <Flame className="w-5 h-5 text-amber-400" />
              <span>{lang === 'tr' ? '1. Çikolata Zehirlenme Doz Hesabı' : '1. Chocolate Ingestion Calculator'}</span>
            </h3>

            {/* Species Select */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPetType('dog')}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-bold text-sm transition-all ${
                  petType === 'dog'
                    ? 'border-amber-500 bg-amber-500/10 text-amber-300 shadow-sm'
                    : 'border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span>🐕</span>
                <span>{lang === 'tr' ? 'Köpek' : 'Dog'}</span>
              </button>
              <button
                type="button"
                onClick={() => setPetType('cat')}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-bold text-sm transition-all ${
                  petType === 'cat'
                    ? 'border-amber-500 bg-amber-500/10 text-amber-300 shadow-sm'
                    : 'border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span>🐈</span>
                <span>{lang === 'tr' ? 'Kedi' : 'Cat'}</span>
              </button>
            </div>

            {/* Weight & Amount */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {lang === 'tr' ? 'Dostunuzun Kilosu (kg)' : 'Pet Weight (kg)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0.5"
                    max="90"
                    step="0.5"
                    value={weightKg}
                    onChange={(e) => setWeightKg(parseFloat(e.target.value) || 1)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold focus:ring-2 focus:ring-amber-500"
                  />
                  <span className="absolute right-3.5 top-3 text-xs text-slate-500 font-bold">KG</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {lang === 'tr' ? 'Tüketilen Miktar (Gram)' : 'Amount Eaten (Grams)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    step="5"
                    value={amountGrams}
                    onChange={(e) => setAmountGrams(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold focus:ring-2 focus:ring-amber-500"
                  />
                  <span className="absolute right-3.5 top-3 text-xs text-slate-500 font-bold">GRAM</span>
                </div>
              </div>
            </div>

            {/* Chocolate Type Buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2">
                {lang === 'tr' ? 'Çikolata Türü (Kakao Oranı)' : 'Chocolate Type (Cocoa %)'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { key: 'white', labelTr: 'Beyaz Çikolata', sub: '~0.1 mg/g' },
                  { key: 'milk', labelTr: 'Sütlü Çikolata', sub: '~2.3 mg/g' },
                  { key: 'dark', labelTr: 'Bitter (%50-70)', sub: '~6.0 mg/g' },
                  { key: 'cocoa_powder', labelTr: 'Kakao Tozu (%100)', sub: '~16.0 mg/g' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setChocolateType(item.key as ChocolateType)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      chocolateType === item.key
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="block text-xs font-bold text-white">{item.labelTr}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Result Gauge */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {lang === 'tr' ? 'Hesaplanan Teobromin Dozu' : 'Estimated Theobromine Dose'}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-black border ${calculation.badgeColor}`}>
                  {lang === 'tr' ? calculation.labelTr : calculation.labelEn}
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <div className="text-4xl font-black text-white">
                  {calculation.mgPerKg}
                  <span className="text-sm font-semibold text-slate-400 ml-1.5">mg / kg</span>
                </div>
                <span className="text-xs text-slate-500">
                  (Toplam: {calculation.totalTheobromineMg} mg teobromin)
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'tr' ? calculation.adviceTr : calculation.adviceEn}
              </p>

              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${tenant.emergencyPhone}`}
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>7/24 Acil Hekimi Ara: {tenant.emergencyPhone}</span>
                </a>
                <a
                  href={emergencyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Bildirimi</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Household Toxic Items Quick Directory */}
          <div className="lg:col-span-5 bg-slate-950/80 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Skull className="w-5 h-5 text-rose-400" />
                <span>{lang === 'tr' ? '2. Ev İçi Ölümcül Toksinler' : '2. Household Toxic Directory'}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {lang === 'tr' ? 'Evde en sık zehirlenmeye yol açan tehlikeli maddeler' : 'Common high-risk household pet toxins'}
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="text"
                placeholder={lang === 'tr' ? 'Bitki, ilaç veya gıda ara...' : 'Search plant, medication...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {/* Toxins List */}
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {filteredToxins.map((tox) => (
                <div
                  key={tox.id}
                  className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-black text-white text-sm block">
                        {lang === 'tr' ? tox.nameTr : tox.nameEn}
                      </span>
                      <span className="text-[10px] text-amber-400 font-semibold">{tox.target} &bull; {tox.category}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-950 text-rose-300 border border-rose-800">
                      {tox.severity === 'fatal' ? 'Ölümcül' : 'Yüksek Risk'}
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'tr' ? tox.descTr : tox.descEn}
                  </p>
                  <div className="pt-2 border-t border-slate-800/80 text-[11px] text-rose-300 font-medium">
                    ⚡ {lang === 'tr' ? tox.actionTr : 'Contact veterinary emergency department immediately.'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
