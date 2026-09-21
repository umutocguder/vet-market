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
import { PetPassport, ClinicTenant } from '@/lib/types';
import { 
  ShieldCheck, Award, QrCode, Printer, CheckCircle2, 
  Calendar, AlertCircle, Sparkles, Heart, Activity, User, Phone, MapPin 
} from 'lucide-react';
import Link from 'next/link';

interface PetPassportViewProps {
  passport: PetPassport;
  clinic: ClinicTenant;
}

export const PetPassportView: React.FC<PetPassportViewProps> = ({ passport, clinic }) => {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4 sm:px-6 lg:px-8 text-slate-100 flex flex-col items-center">
      
      {/* Top action buttons */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8 print:hidden">
        <Link
          href={`/${clinic.slug}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-white px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 transition"
        >
          &larr; {clinic.name} Ana Sayfası
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 px-5 py-2.5 rounded-xl shadow-lg transition"
          >
            <Printer className="w-4 h-4" />
            <span>Yazdır / PDF Olarak Kaydet</span>
          </button>
        </div>
      </div>

      {/* Main Passport Document Card */}
      <div className="w-full max-w-4xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 rounded-3xl border-2 border-amber-500/40 shadow-2xl p-6 sm:p-10 relative overflow-hidden print:border-slate-800 print:text-black print:bg-white">
        
        {/* Background watermark badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Passport Header Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-amber-500/30 pb-8 gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl text-white shadow-xl"
              style={{ backgroundColor: clinic.theme.primaryColor }}
            >
              {clinic.name.charAt(0)}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/60 border border-amber-600/40">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Resmi Doğrulanmış Sağlık Pasaportu</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Veteriner Hasta & Aşı Karnesi
              </h1>
              <p className="text-xs text-slate-400">
                Düzenleyen Klinik: <strong>{clinic.name}</strong> &bull; {clinic.city}
              </p>
            </div>
          </div>

          <div className="p-3 bg-white rounded-2xl border-2 border-amber-500/40 shadow-lg text-center shrink-0">
            <div className="w-20 h-20 bg-slate-900 text-white flex flex-col items-center justify-center rounded-xl p-1 font-mono text-[10px] space-y-1">
              <QrCode className="w-10 h-10 text-emerald-400" />
              <span className="text-[9px] text-amber-300 font-bold tracking-tight">KONTROL ET</span>
            </div>
            <p className="text-[10px] text-slate-600 font-bold mt-1">QR KODU TARA</p>
          </div>
        </div>

        {/* Patient Identity & Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8 border-b border-slate-800">
          
          {/* Patient Photo & Status */}
          <div className="md:col-span-4 flex flex-col items-center sm:items-start space-y-3">
            <div className="relative w-48 h-48 rounded-3xl overflow-hidden border-2 border-amber-500/40 shadow-xl bg-slate-800">
              <img
                src={passport.photoUrl}
                alt={passport.petName}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 bg-emerald-500 text-white p-1 rounded-full shadow">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            <div className="w-full text-center sm:text-left space-y-1">
              <h2 className="text-2xl font-black text-white flex items-center justify-center sm:justify-start gap-2">
                <span>{passport.petName}</span>
                <span className="text-sm font-normal text-slate-400">
                  ({passport.petType === 'cat' ? '🐱 Kedi' : passport.petType === 'dog' ? '🐶 Köpek' : '🐾 Egzotik'})
                </span>
              </h2>
              <p className="text-xs text-amber-400 font-bold tracking-wider uppercase">
                {passport.breed}
              </p>
            </div>
          </div>

          {/* Biometrics & Medical Demographics */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">Mikroçip Numarası:</span>
              <p className="font-mono text-sm font-black text-emerald-400">{passport.chipNumber}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">Doğum Tarihi:</span>
              <p className="font-bold text-white text-sm">{passport.birthDate}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">Cinsiyet / Kısırlaştırma:</span>
              <p className="font-bold text-white text-sm">
                {passport.gender === 'male' ? 'Erkek ♂' : 'Dişi ♀'} &bull; {passport.isNeutered ? 'Kısır' : 'Kısır Değil'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">Vücut Ağırlığı:</span>
              <p className="font-bold text-white text-sm">{passport.weightKg} Kg</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">Kan Grubu:</span>
              <p className="font-bold text-white text-sm">{passport.bloodType || 'Belirtilmemiş'}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">Düzenlenme Tarihi:</span>
              <p className="font-bold text-white text-sm">{passport.issuedAt.split('T')[0]}</p>
            </div>

            {/* Owner Details */}
            <div className="col-span-2 sm:col-span-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300 font-medium">Hasta Sahibi: <strong>{passport.ownerName}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">{passport.ownerPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 text-[11px]">{passport.ownerAddress}</span>
              </div>
            </div>

            {/* Medical Alerts (if any) */}
            {passport.medicalAlerts && passport.medicalAlerts.length > 0 && (
              <div className="col-span-2 sm:col-span-3 p-4 rounded-2xl bg-rose-950/40 border border-rose-800/60 text-rose-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-xs text-rose-400">
                  <AlertCircle className="w-4 h-4 text-rose-500" />
                  <span>Klinik & Alerji Uyarıları:</span>
                </div>
                <ul className="list-disc list-inside text-xs space-y-0.5 pl-1">
                  {passport.medicalAlerts.map((alert, idx) => (
                    <li key={idx}>{alert}</li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>

        {/* Vaccination History Table */}
        <div className="py-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                <span>Uygulanan Aşılar & Koruma Geçmişi</span>
              </h3>
              <p className="text-xs text-slate-400">
                Resmi aşı kayıtları ve bir sonraki rapel uygulama tarihleri
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold text-emerald-400 bg-emerald-950 border border-emerald-800">
              {passport.vaccinations.length} Kayıtlı Uygulama
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Aşı Adı</th>
                  <th className="py-3 px-3">Uygulama Tarihi</th>
                  <th className="py-3 px-3">Sonraki Rapel Tarihi</th>
                  <th className="py-3 px-3">Seri / Parti No</th>
                  <th className="py-3 px-3">Uygulayan Hekim</th>
                  <th className="py-3 px-3 text-right">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {passport.vaccinations.map((vac) => (
                  <tr key={vac.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-3 font-bold text-white">{vac.name}</td>
                    <td className="py-3.5 px-3 text-slate-300">{vac.administeredDate}</td>
                    <td className="py-3.5 px-3 font-bold text-amber-400">{vac.nextDueDate}</td>
                    <td className="py-3.5 px-3 font-mono text-slate-400">{vac.batchNumber}</td>
                    <td className="py-3.5 px-3 text-slate-300">{vac.veterinarianName}</td>
                    <td className="py-3.5 px-3 text-right">
                      {vac.status === 'completed' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/80">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Tamamlandı</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-800/80">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Zamanı Yaklaşıyor</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Passport Footer & Official Stamp */}
        <div className="pt-8 border-t border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-bold text-slate-300">{clinic.name} &bull; Dijital Pasaport Sistemi</p>
            <p>5996 Sayılı Veteriner Hizmetleri Kanunu ve Bakanlık PETVET sistemi uyumludur.</p>
          </div>

          <div className="p-3 rounded-2xl border border-amber-500/40 bg-amber-950/20 text-center text-[11px] font-bold text-amber-300">
            <span>✓ DİJİTAL MÜHÜR & VETERİNER ONAYI</span>
            <span className="block text-[10px] text-slate-400 font-mono mt-0.5">KOD: VET-PASS-{passport.id.toUpperCase()}</span>
          </div>
        </div>

      </div>

    </div>
  );
};
