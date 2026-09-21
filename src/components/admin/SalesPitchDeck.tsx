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
import Link from 'next/link';
import { 
  TrendingUp, DollarSign, Clock, Users, PhoneCall, 
  ExternalLink, Sparkles, CheckCircle2, ChevronRight, 
  HelpCircle, ShieldCheck, Heart, Award, ArrowUpRight 
} from 'lucide-react';
import { ClinicTenant } from '@/lib/types';

interface SalesPitchDeckProps {
  tenants: ClinicTenant[];
  onSelectTenantDemo: (slug: string) => void;
}

export function SalesPitchDeck({ tenants, onSelectTenantDemo }: SalesPitchDeckProps) {
  // ROI Calculator Parameters
  const [dailyPatients, setDailyPatients] = useState<number>(18);
  const [missedCallPct, setMissedCallPct] = useState<number>(20);
  const [avgTicketPrice, setAvgTicketPrice] = useState<number>(1250);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  // Financial Calculations
  const workingDaysMonth = 26;
  const potentialLostPatientsMonthly = Math.round((dailyPatients * (missedCallPct / 100)) * workingDaysMonth);
  // Assume VetClinic Studio recaptures 40% of those lost patients through 24/7 web booking & WhatsApp triage
  const recoveredPatientsMonthly = Math.round(potentialLostPatientsMonthly * 0.45);
  const recoveredRevenueMonthly = recoveredPatientsMonthly * avgTicketPrice;
  // Time saved: average 5 minutes spent per phone appointment booking
  const hoursSavedMonthly = Math.round((dailyPatients * 5 * workingDaysMonth) / 60);

  const DEMO_PRESETS = [
    {
      id: 'pati-hayat',
      name: 'Pati Hayat Kliniği (Butik & Cerrahi)',
      category: 'Kadıköy / Genel Klinik',
      badge: 'Zümrüt Yeşili & Sky Blue',
      desc: '7/24 Acil, WSAVA Aşı Takvimi, Dijital Pasaport ve Reçeteli Eczane vitrini.',
      slug: 'pati-hayat'
    },
    {
      id: 'anadolu-vet',
      name: 'Anadolu Veteriner Polikliniği',
      category: 'Çankaya / Poliklinik & Ortopedi',
      badge: 'Safir Mavisi & İndigo',
      desc: 'İleri cerrahi, ameliyathane turu, pre-op tahlil sonuçları ve hasta CRM altyapısı.',
      slug: 'anadolu-vet'
    }
  ];

  const OBJECTION_HANDLERS = [
    {
      q: '“Bizim zaten aktif bir Instagram sayfamız var, web sitesine gerek var mı?”',
      a: 'Hocam haklısınız, Instagram vitrin için harika; fakat ameliyattayken veya kedi tutarken gelen DM’lere ve aramalara anında dönemiyorsunuz. Hasta sahibi 5 dakika cevap alamayınca haritadan en yakın diğer kliniğe gidiyor. Bu sistem 7/24 otomatik randevu alır, tahlil sonucunu ve aşı karnesini tek tıkla WhatsApp’tan iletir.'
    },
    {
      q: '“Bakanlığın PETVET sistemi ve kliniğimizin muhasebe programı var zaten.”',
      a: 'Hocam PETVET ve ERP (BulutVet/Kolayvet) sizin iç muhasebe ve çip kayıt sisteminizdir; hasta sahipleri oraya giremez. VetClinic Studio ise hasta sahibinin telefonundaki dijital cüzdan gibidir. Boyundaki QR tasmayı taratınca aşısını, tahlilini ve acil kliniğinizi görür.'
    },
    {
      q: '“Biz teknolojiyle çok uğraşamayız, zamanımız yok.”',
      a: 'Hocam tam da bu yüzden buradayım. Hiçbir teknik bilgiye ihtiyacınız yok. Kliniğinizi şu an iPad’imden 2 dakikada açıyorum, yarın sabah Google’da ve WhatsApp’ınızda canlı yayında.'
    }
  ];

  return (
    <div className="space-y-10">
      {/* Top Value Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-2xl border border-indigo-500/30">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Saha Satış Temsilcisi iPad Sunum Kiti</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Klinik Sahibine 3 Dakikada Değer Kanıtlama & Ciro Hesabı
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Gezdiğiniz klinik hekimine bu ekranı gösterin: Telefon meşgulken kaçan randevuların maddi karşılığını ve VetClinic Studio ile kazanacağı net ek ciroyu canlı hesaplayın.
          </p>
        </div>
      </div>

      {/* Interactive Clinic ROI Calculator */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block">Finansal Simülasyon</span>
            <h3 className="text-2xl font-black text-slate-900">
              Klinik Gelir & Verimlilik (ROI) Hesaplayıcı
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Hekimden günlük ortalama hasta sayısını öğrenin ve sürgüleri birlikte ayarlayın.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <TrendingUp className="w-4 h-4" />
            <span>Ortalama 1 Haftada Yatırımın Geri Dönüşü</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Sliders Form */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-bold text-slate-800">
                  1. Günlük Ortalama Hasta / Muayene Sayısı
                </label>
                <span className="text-base font-extrabold text-emerald-700 bg-emerald-50 px-3 py-0.5 rounded-lg border border-emerald-200">
                  {dailyPatients} Hasta / gün
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={dailyPatients}
                onChange={(e) => setDailyPatients(parseInt(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <span className="text-[11px] text-slate-400">Türkiye klinik ortalaması: 12 - 25 hasta</span>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-bold text-slate-800">
                  2. Ameliyatta / Yoğunken Cevapsız Kalan Çağrı Oranı
                </label>
                <span className="text-base font-extrabold text-rose-700 bg-rose-50 px-3 py-0.5 rounded-lg border border-rose-200">
                  %{missedCallPct} Kaçırılan Çağrı
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="45"
                step="5"
                value={missedCallPct}
                onChange={(e) => setMissedCallPct(parseInt(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
              <span className="text-[11px] text-slate-400">Sektör verisi: Muayene sırasında gelen her 5 çağrıdan 1'i meşgule düşüyor</span>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-bold text-slate-800">
                  3. Ortalama Hasta Başı Muayene & Reçete Sepeti
                </label>
                <span className="text-base font-extrabold text-indigo-700 bg-indigo-50 px-3 py-0.5 rounded-lg border border-indigo-200">
                  ₺{avgTicketPrice.toLocaleString('tr-TR')} / hasta
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="3000"
                step="100"
                value={avgTicketPrice}
                onChange={(e) => setAvgTicketPrice(parseInt(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-[11px] text-slate-400">Muayene + Aşı + Parazit veya Reçeteli Mama sepeti</span>
            </div>
          </div>

          {/* ROI Cards */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-emerald-500/30">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                Otomasyon Sayesinde Geri Kazanılan Gelir
              </span>
              <div className="text-4xl sm:text-5xl font-black text-white mt-2">
                +₺{recoveredRevenueMonthly.toLocaleString('tr-TR')}
                <span className="text-base font-semibold text-emerald-400 ml-2">/ ay</span>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                7/24 web rezervasyonu ve acil triyaj sayesinde ayda yaklaşık <strong>+{recoveredPatientsMonthly} hasta</strong> başka kliniğe gitmekten kurtarılır.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-800 text-xs">
                <div className="bg-slate-800/60 p-3 rounded-xl">
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Zaman Tasarrufu</span>
                  </div>
                  <span className="text-lg font-bold text-white block mt-1">
                    {hoursSavedMonthly} Saat / Ay
                  </span>
                  <span className="text-[10px] text-slate-400">Telefonda randevu yazmaktan kurtarılan mesai</span>
                </div>

                <div className="bg-slate-800/60 p-3 rounded-xl">
                  <div className="flex items-center gap-1 text-slate-400">
                    <Users className="w-3.5 h-3.5 text-sky-400" />
                    <span>Hasta Sadakati</span>
                  </div>
                  <span className="text-lg font-bold text-white block mt-1">
                    +%42 Artış
                  </span>
                  <span className="text-[10px] text-slate-400">QR Dijital Pasaport ve aşı hatırlatma ile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1-Click Live Clinic Demo Stager */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
        <div className="pb-6 border-b border-slate-200 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 block">Canlı Gösterim Modu</span>
          <h3 className="text-2xl font-black text-slate-900">
            1-Saniyede Canlı Klinik Sahneleme (Demo Demosu)
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Hekimin karşısındayken ilgili konsepti seçin ve iPad’i önüne uzatın.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {DEMO_PRESETS.map((demo) => (
            <div
              key={demo.id}
              className="p-6 rounded-2xl border-2 border-slate-200 hover:border-indigo-500 bg-slate-50/50 hover:bg-indigo-50/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800">
                    {demo.category}
                  </span>
                  <span className="text-[11px] font-semibold text-indigo-600 font-mono">
                    /{demo.slug}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-900 transition-colors">
                  {demo.name}
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {demo.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                <Link
                  href={`/${demo.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  <span>Canlı Kliniği Aç</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/${demo.slug}/passport/pass-limon-001`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-800 transition-colors"
                >
                  <span>Dijital Pasaportu Göster</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Objection Battlecards (İtiraz Karşılama) */}
      <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200">
        <div className="flex items-center gap-2 text-indigo-600 mb-2">
          <HelpCircle className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Saha Satış Rehberi</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-4">
          Veteriner Hekim İtirazlarını Çözme Rehberi
        </h3>
        <div className="space-y-3">
          {OBJECTION_HANDLERS.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm"
            >
              <h5 className="text-sm font-bold text-slate-900 mb-1">{item.q}</h5>
              <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
