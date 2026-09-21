/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Activity, Printer, Share2, CheckCircle2, AlertTriangle, 
  ArrowLeft, ShieldCheck, Stethoscope, Calendar, Phone, 
  MessageCircle, HeartPulse, Sparkles 
} from 'lucide-react';
import { LabTestResult, ClinicTenant, LabBiomarker } from '@/lib/types';

interface LabResultViewProps {
  result: LabTestResult;
  tenant: ClinicTenant;
}

export function LabResultView({ result, tenant }: LabResultViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${result.petName} - Laboratuvar Tahlil Raporu | ${tenant.name}`,
          text: `${result.petName} isimli dostumuzun ${result.testType} tahlil sonuçları hazır.`,
          url: window.location.href,
        });
      } catch (err) {
        // Ignored if cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Rapor bağlantısı panoya kopyalandı!');
    }
  };

  const hemogramMarkers = result.biomarkers.filter(b => b.category === 'hemogram');
  const biochemistryMarkers = result.biomarkers.filter(b => b.category === 'biochemistry' || b.category === 'electrolytes');

  const renderGauge = (marker: LabBiomarker) => {
    const rangeSpan = marker.maxRange - marker.minRange;
    const paddingSpan = rangeSpan * 0.4;
    const totalMin = Math.max(0, marker.minRange - paddingSpan);
    const totalMax = marker.maxRange + paddingSpan;
    const totalSpan = totalMax - totalMin;

    const valuePct = Math.min(100, Math.max(0, ((marker.value - totalMin) / totalSpan) * 100));
    const minPct = ((marker.minRange - totalMin) / totalSpan) * 100;
    const maxPct = ((marker.maxRange - totalMin) / totalSpan) * 100;

    const isNormal = marker.value >= marker.minRange && marker.value <= marker.maxRange;
    const isHigh = marker.value > marker.maxRange;
    const isLow = marker.value < marker.minRange;

    return (
      <div key={marker.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-sm">{marker.code}</span>
              <span className="text-xs text-slate-500 font-medium">({marker.name})</span>
            </div>
            {marker.interpretation && (
              <p className="text-[11px] text-slate-500 mt-0.5">{marker.interpretation}</p>
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-base font-extrabold ${isNormal ? 'text-slate-900' : isHigh ? 'text-rose-600' : 'text-amber-600'}`}>
              {marker.value} {marker.unit}
            </span>
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
              isNormal 
                ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                : isHigh 
                  ? 'bg-rose-100 text-rose-800 border-rose-200' 
                  : 'bg-amber-100 text-amber-800 border-amber-200'
            }`}>
              {isNormal ? 'Normal' : isHigh ? 'Yüksek' : 'Düşük'}
            </span>
          </div>
        </div>

        {/* Visual Range Bar */}
        <div className="relative pt-3 pb-1">
          <div className="h-2 w-full bg-slate-200 rounded-full relative overflow-hidden">
            {/* Safe Zone Highlight */}
            <div 
              className="absolute top-0 bottom-0 bg-emerald-300 opacity-60"
              style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
            />
          </div>

          {/* Value Indicator Pointer */}
          <div 
            className="absolute top-1 transform -translate-x-1/2 flex flex-col items-center pointer-events-none"
            style={{ left: `${valuePct}%` }}
          >
            <div className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-md ${
              isNormal ? 'bg-emerald-600' : isHigh ? 'bg-rose-600' : 'bg-amber-500'
            }`} />
          </div>

          {/* Reference Min & Max Labels */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 font-semibold">
            <span>Min Ref: {marker.minRange}</span>
            <span className="text-emerald-700">Fizyolojik Aralık</span>
            <span>Maks Ref: {marker.maxRange}</span>
          </div>
        </div>
      </div>
    );
  };

  const whatsappInquiryUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba ${tenant.name}, ${result.petName} isimli hastamın tahlil sonuçlarını inceledim (#${result.id}). Hekimimizle sonuçlar hakkında görüşebilir miyim?`
  )}`;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Action Bar (Hidden on print) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href={`/${tenant.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{tenant.name} Ana Sayfası</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all shadow-sm"
          >
            <Share2 className="w-4 h-4" />
            <span>Paylaş</span>
          </button>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all shadow"
          >
            <Printer className="w-4 h-4" />
            <span>Yazdır / PDF İndir</span>
          </button>
        </div>
      </div>

      {/* Main Report Document Sheet */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden print:shadow-none print:border-none print:rounded-none">
        {/* Document Header */}
        <div className="p-6 sm:p-8 border-b border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Resmi Doğrulanmış Klinik Laboratuvarı</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {tenant.name}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                Klinik Patoloji & Biyokimya Teşhis Raporu
              </p>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-white">Rapor No: #{result.id.toUpperCase()}</p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tahlil Tarihi: {result.testDate}</span>
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Stethoscope className="w-3.5 h-3.5 text-emerald-400" />
                <span>Hekim: {result.veterinarianName}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Patient Card Grid */}
        <div className="p-6 sm:p-8 bg-slate-50/70 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Hasta Adı</span>
            <span className="text-lg font-bold text-slate-900">{result.petName}</span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Tür</span>
            <span className="text-sm font-semibold text-slate-800">{result.petType === 'dog' ? '🐕 Köpek' : '🐈 Kedi'}</span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Hasta Yakını</span>
            <span className="text-sm font-semibold text-slate-800">{result.ownerName}</span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Tetkik Grubu</span>
            <span className="text-xs font-semibold text-slate-800 truncate block">{result.testType}</span>
          </div>
        </div>

        {/* Diagnostic Assessment Banner */}
        <div className="p-6 sm:p-8 border-b border-slate-200 bg-emerald-50/60">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-emerald-950">
                Klinik Patolog & Hekim Değerlendirmesi
              </h3>
              <p className="text-xs text-emerald-900 mt-1.5 leading-relaxed font-medium">
                {result.diagnosticSummary}
              </p>
              <div className="mt-3 pt-3 border-t border-emerald-200/60 text-xs text-emerald-800">
                <span className="font-bold">Tedavi & Beslenme Tavsiyesi: </span>
                {result.clinicalAdvice}
              </div>
            </div>
          </div>
        </div>

        {/* Biomarkers Section */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Hemogram / CBC */}
          {hemogramMarkers.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200">
                <HeartPulse className="w-5 h-5 text-rose-500" />
                <h2 className="text-lg font-bold text-slate-900">
                  Tam Kan Sayımı (Hemogram / CBC)
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hemogramMarkers.map(renderGauge)}
              </div>
            </div>
          )}

          {/* Biochemistry */}
          {biochemistryMarkers.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200">
                <Activity className="w-5 h-5 text-sky-500" />
                <h2 className="text-lg font-bold text-slate-900">
                  Biyokimya & Organ Fonksiyon Paneli
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {biochemistryMarkers.map(renderGauge)}
              </div>
            </div>
          )}
        </div>

        {/* Footer Stamp & Clinic Contacts */}
        <div className="p-6 sm:p-8 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 space-y-0.5">
            <p className="font-semibold text-slate-700">{tenant.name} Teşhis Laboratuvarı</p>
            <p>{tenant.address}</p>
            <p>Acil İletişim: {tenant.emergencyPhone} | Tel: {tenant.phone}</p>
          </div>
          <div className="print:hidden">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Hekimle WhatsApp’tan Görüş</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
