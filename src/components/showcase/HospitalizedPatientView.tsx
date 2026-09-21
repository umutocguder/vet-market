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
  HeartPulse, Activity, Thermometer, Clock, ShieldCheck, 
  CheckCircle2, ArrowLeft, Phone, MessageCircle, AlertCircle, Calendar 
} from 'lucide-react';
import { HospitalizedPatient, ClinicTenant } from '@/lib/types';

interface HospitalizedPatientViewProps {
  patient: HospitalizedPatient;
  tenant: ClinicTenant;
}

export function HospitalizedPatientView({ patient, tenant }: HospitalizedPatientViewProps) {
  const latestVital = patient.vitals[0];

  const statusConfig = {
    recovering: {
      labelTr: 'Uyanma & Post-Op İyileşme Fazında',
      color: 'bg-sky-50 text-sky-800 border-sky-200',
      dot: 'bg-sky-500',
      badgeTr: 'Ameliyat Sonrası Takip'
    },
    stable: {
      labelTr: 'Genel Durumu Stabil & Tedavisi Sürüyor',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      dot: 'bg-emerald-500',
      badgeTr: 'Stabil'
    },
    under_observation: {
      labelTr: 'Klinik Yoğun Gözlem Altında',
      color: 'bg-amber-50 text-amber-800 border-amber-200',
      dot: 'bg-amber-500',
      badgeTr: 'Gözlem'
    },
    ready_for_discharge: {
      labelTr: 'Taburcu Edilmeye Hazır!',
      color: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      dot: 'bg-indigo-500',
      badgeTr: 'Taburcu'
    }
  }[patient.status] || {
    labelTr: 'Yatışta',
    color: 'bg-slate-50 text-slate-800 border-slate-200',
    dot: 'bg-slate-500',
    badgeTr: 'Yatan Hasta'
  };

  const icuWhatsAppUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba ${tenant.name} Yatan Hasta / Yoğun Bakım Ekibi,\n${patient.petName} (#${patient.id}) isimli hastamın durumu hakkında bilgi almak ve ziyaret saatinde klinikte olmak istiyorum.`
  )}`;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between">
        <Link
          href={`/${tenant.slug}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{tenant.name} Ana Sayfası</span>
        </Link>
        <span className="text-xs font-mono font-bold text-slate-500">
          KAFES: {patient.cageNumber}
        </span>
      </div>

      {/* Main Patient Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden space-y-6">
        {/* Header Banner */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>7/24 Gözetimli Yoğun Bakım & Yatan Hasta Ünitesi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {patient.petName}
              <span className="text-base font-normal text-slate-300 ml-2">
                ({patient.petType === 'cat' ? '🐈 Kedi' : '🐕 Köpek'} &bull; {patient.breed})
              </span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Hasta Sahibi: <strong>{patient.ownerName}</strong> &bull; Sorumlu Hekim: <strong>{patient.attendingVeterinarian}</strong>
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-left sm:text-right space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Yatış Tarihi</span>
            <span className="text-xs font-bold text-white block">{patient.admissionDate}</span>
            <span className="text-[10px] text-emerald-400 font-semibold block">Tahmini Taburcu: {patient.estimatedDischargeDate || 'Stabilizasyon Sonrası'}</span>
          </div>
        </div>

        {/* Live Status Banner */}
        <div className="px-6 sm:px-8">
          <div className={`p-4 rounded-2xl border ${statusConfig.color} flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${statusConfig.dot} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${statusConfig.dot}`}></span>
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider block text-slate-500">Anlık Klinik Durum</span>
                <span className="text-sm font-black text-slate-900">{statusConfig.labelTr}</span>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-700 shadow-sm">
              {statusConfig.badgeTr}
            </span>
          </div>
        </div>

        {/* Medical Diagnosis Card */}
        <div className="px-6 sm:px-8">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Klinik Tanı & Yatış Nedeni</span>
            <p className="text-sm font-bold text-slate-800 mt-1">{patient.diagnosis}</p>
          </div>
        </div>

        {/* Latest Vitals Grid */}
        {latestVital && (
          <div className="px-6 sm:px-8 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                <span>Son Ölçülen Yaşamsal Fonksiyonlar (Vital Bulgular)</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold">Ölçüm Saati: {latestVital.recordedAt}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[11px] font-semibold text-slate-500 block">Vücut Isısı</span>
                <span className="text-2xl font-black text-slate-900 block mt-1">{latestVital.temperatureC}°C</span>
                <span className="text-[10px] text-emerald-600 font-bold">Fizyolojik (38-39°C)</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[11px] font-semibold text-slate-500 block">Kalp Nabzı</span>
                <span className="text-2xl font-black text-slate-900 block mt-1">{latestVital.heartRateBpm}</span>
                <span className="text-[10px] text-emerald-600 font-bold">bpm (Ritmik)</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[11px] font-semibold text-slate-500 block">Solunum Sayısı</span>
                <span className="text-2xl font-black text-slate-900 block mt-1">{latestVital.respirationRate}</span>
                <span className="text-[10px] text-emerald-600 font-bold">nefes / dk</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[11px] font-semibold text-slate-500 block">Oksijen (SpO2)</span>
                <span className="text-2xl font-black text-emerald-600 block mt-1">%{latestVital.spo2Percent}</span>
                <span className="text-[10px] text-emerald-600 font-bold">Optimum Düzey</span>
              </div>
            </div>
          </div>
        )}

        {/* ICU Nurse & Medical Diary */}
        <div className="px-6 sm:px-8 space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-sky-600" />
            <span>Yoğun Bakım & Hemşire Takip Günlüğü</span>
          </h3>

          <div className="space-y-2.5">
            {patient.notes.map((n) => (
              <div key={n.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{n.author}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-semibold">
                      {n.category === 'medication' ? 'İlaç & Analjezik' : n.category === 'vitals' ? 'Vital Takip' : 'Genel'}
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{n.note}</p>
                </div>
                <span className="text-[11px] font-mono font-semibold text-slate-400 shrink-0">{n.recordedAt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visiting Hours & Footer CTA */}
        <div className="p-6 sm:p-8 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600 space-y-0.5">
            <span className="font-bold text-slate-900 block text-sm">Ziyaret Saatleri: {patient.visitingHours}</span>
            <p>Yoğun bakım hijyen protokolü gereği her defasında tek ziyaretçi kabul edilmektedir.</p>
          </div>

          <a
            href={icuWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Yoğun Bakım Ekibine WhatsApp ile Yaz</span>
          </a>
        </div>
      </div>
    </div>
  );
}
