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
  Activity, Printer, Share2, CheckCircle2, 
  ArrowLeft, ShieldCheck, Stethoscope, Calendar, 
  MessageCircle, HeartPulse 
} from 'lucide-react';
import { LabTestResult, ClinicTenant, LabBiomarker, SupportedLocale } from '@/lib/types';

interface LabResultViewProps {
  result: LabTestResult;
  tenant: ClinicTenant;
  lang?: SupportedLocale;
}

export function LabResultView({ result, tenant, lang = 'tr' }: LabResultViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${result.petName} - ${lang === 'tr' ? 'Laboratuvar Tahlil Raporu' : 'Lab Test Report'} | ${tenant.name}`,
          text: lang === 'tr' 
            ? `${result.petName} isimli dostumuzun ${result.testType} tahlil sonuçları hazır.`
            : `Laboratory test results for ${result.petName} (${result.testType}) are available.`,
          url: window.location.href,
        });
      } catch {
        // Ignored if cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(lang === 'tr' ? 'Rapor bağlantısı panoya kopyalandı!' : 'Report link copied to clipboard!');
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

    const statusLabel = isNormal 
      ? (lang === 'tr' ? 'Normal' : 'Normal') 
      : isHigh 
      ? (lang === 'tr' ? 'Yüksek' : 'Elevated') 
      : (lang === 'tr' ? 'Düşük' : 'Low');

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
              {statusLabel}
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
            <span>{lang === 'tr' ? 'Min Ref:' : 'Min Ref:'} {marker.minRange}</span>
            <span className="text-emerald-700">{lang === 'tr' ? 'Fizyolojik Aralık' : 'Physiological Range'}</span>
            <span>{lang === 'tr' ? 'Maks Ref:' : 'Max Ref:'} {marker.maxRange}</span>
          </div>
        </div>
      </div>
    );
  };

  const whatsappInquiryUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    lang === 'tr'
      ? `Merhaba ${tenant.name}, ${result.petName} isimli hastamın tahlil sonuçlarını inceledim (#${result.id}). Hekimimizle sonuçlar hakkında görüşebilir miyim?`
      : `Hello ${tenant.name}, I reviewed the lab results for ${result.petName} (#${result.id}). Could I consult with the attending veterinarian?`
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
          <span>{lang === 'tr' ? `${tenant.name} Ana Sayfası` : `Back to ${tenant.name}`}</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all shadow-sm"
          >
            <Share2 className="w-4 h-4" />
            <span>{lang === 'tr' ? 'Paylaş' : 'Share'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all shadow"
          >
            <Printer className="w-4 h-4" />
            <span>{lang === 'tr' ? 'Yazdır / PDF İndir' : 'Print / Save PDF'}</span>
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
                <span>{lang === 'tr' ? 'Resmi Doğrulanmış Klinik Laboratuvarı' : 'Accredited Veterinary Diagnostic Laboratory'}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {tenant.name}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                {lang === 'tr' ? 'Klinik Patoloji & Biyokimya Teşhis Raporu' : 'Clinical Pathology & Biochemistry Diagnostic Report'}
              </p>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-white">{lang === 'tr' ? 'Rapor No:' : 'Report ID:'} #{result.id.toUpperCase()}</p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'tr' ? 'Tahlil Tarihi:' : 'Test Date:'} {result.testDate}</span>
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Stethoscope className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'tr' ? 'Hekim:' : 'Veterinarian:'} {result.veterinarianName}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Patient Card Grid */}
        <div className="p-6 sm:p-8 bg-slate-50/70 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {lang === 'tr' ? 'Hasta Adı' : 'Patient Name'}
            </span>
            <span className="text-lg font-bold text-slate-900">{result.petName}</span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {lang === 'tr' ? 'Tür' : 'Species'}
            </span>
            <span className="text-sm font-semibold text-slate-800">
              {result.petType === 'dog' ? (lang === 'tr' ? '🐕 Köpek' : '🐕 Canine') : (lang === 'tr' ? '🐈 Kedi' : '🐈 Feline')}
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {lang === 'tr' ? 'Hasta Yakını' : 'Pet Parent'}
            </span>
            <span className="text-sm font-semibold text-slate-800">{result.ownerName}</span>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {lang === 'tr' ? 'Tetkik Grubu' : 'Panel Type'}
            </span>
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
                {lang === 'tr' ? 'Klinik Patolog & Hekim Değerlendirmesi' : 'Veterinary Pathologist & Clinical Interpretation'}
              </h3>
              <p className="text-xs text-emerald-900 mt-1.5 leading-relaxed font-medium">
                {result.diagnosticSummary}
              </p>
              <div className="mt-3 pt-3 border-t border-emerald-200/60 text-xs text-emerald-800">
                <span className="font-bold">{lang === 'tr' ? 'Tedavi & Beslenme Tavsiyesi: ' : 'Therapeutic & Dietary Guidance: '}</span>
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
                  {lang === 'tr' ? 'Tam Kan Sayımı (Hemogram / CBC)' : 'Complete Blood Count (CBC / Hemogram)'}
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
                  {lang === 'tr' ? 'Biyokimya & Organ Fonksiyon Paneli' : 'Comprehensive Biochemistry & Organ Panel'}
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
            <p className="font-semibold text-slate-700">{tenant.name} {lang === 'tr' ? 'Teşhis Laboratuvarı' : 'Diagnostic Laboratory'}</p>
            <p>{tenant.address}</p>
            <p>{lang === 'tr' ? 'Acil İletişim:' : 'Emergency Hotline:'} {tenant.emergencyPhone} | {lang === 'tr' ? 'Tel:' : 'Phone:'} {tenant.phone}</p>
          </div>
          <div className="print:hidden">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === 'tr' ? 'Hekimle WhatsApp’tan Görüş' : 'Discuss Results via WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
