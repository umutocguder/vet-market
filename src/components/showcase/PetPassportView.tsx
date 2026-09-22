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
import { PetPassport, ClinicTenant, SupportedLocale } from '@/lib/types';
import { 
  QrCode, Printer, CheckCircle2, 
  Calendar, AlertCircle, Sparkles, Activity, User, Phone, MapPin,
  AlertTriangle, Navigation, MessageCircle, X
} from 'lucide-react';
import Link from 'next/link';

interface PetPassportViewProps {
  passport: PetPassport;
  clinic: ClinicTenant;
  lang?: SupportedLocale;
}

export const PetPassportView: React.FC<PetPassportViewProps> = ({ passport, clinic, lang = 'tr' }) => {
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [finderName, setFinderName] = useState('');
  const [finderPhone, setFinderPhone] = useState('');
  const [finderLocation, setFinderLocation] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [sosSent, setSosSent] = useState(false);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert(lang === 'tr' ? 'Tarayıcınız konum servisini desteklemiyor.' : 'Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setFinderLocation(`GPS: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`);
        setIsLocating(false);
      },
      (err) => {
        console.warn('Geolocation failed:', err);
        setIsLocating(false);
        alert(lang === 'tr' ? 'Konum alınamadı, lütfen bulunduğunuz adresi elle yazınız.' : 'Location could not be retrieved, please enter your address manually.');
      }
    );
  };

  const handleSendSos = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!finderName || !finderPhone) {
      alert(lang === 'tr' ? 'Lütfen adınızı ve telefon numaranızı giriniz.' : 'Please enter your name and phone number.');
      return;
    }

    try {
      await fetch('/api/lost-pet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passportId: passport.id,
          tenantSlug: clinic.slug,
          petName: passport.petName,
          finderName,
          finderPhone,
          latitude: coords?.lat,
          longitude: coords?.lng,
          locationAddress: finderLocation,
          message: lang === 'tr' ? 'Tasmadaki QR kod tarandı, dostunuz bulundu.' : 'Collar QR code scanned, your pet was found.',
        })
      });
      setSosSent(true);

      const mapLink = coords 
        ? `https://maps.google.com/?q=${coords.lat},${coords.lng}`
        : (finderLocation || (lang === 'tr' ? 'Konum belirtilmedi' : 'Location not specified'));

      const ownerWaMsg = lang === 'tr'
        ? `🚨 ACİL KAYIP HAYVAN BİLDİRİMİ!\n` +
          `Merhaba ${passport.ownerName}, ${passport.petName} isimli dostunuzu buldum!\n` +
          `👤 Bulan Kişi: ${finderName}\n` +
          `📞 İletişim Telefonum: ${finderPhone}\n` +
          `📍 Bulunduğumuz Konum: ${mapLink}\n` +
          `Lütfen en kısa sürede bana ulaşın.`
        : `🚨 URGENT LOST PET ALERT!\n` +
          `Hello ${passport.ownerName}, I found your pet ${passport.petName}!\n` +
          `👤 Finder Name: ${finderName}\n` +
          `📞 Phone Number: ${finderPhone}\n` +
          `📍 Current Location: ${mapLink}\n` +
          `Please contact me as soon as possible.`;

      const waUrl = `https://wa.me/${passport.ownerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(ownerWaMsg)}`;
      window.open(waUrl, '_blank');
    } catch (err) {
      console.error('Failed to report found pet:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4 sm:px-6 lg:px-8 text-slate-100 flex flex-col items-center">
      
      {/* Top action buttons */}
      <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 mb-8 print:hidden">
        <Link
          href={`/${clinic.slug}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-white px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 transition"
        >
          &larr; {lang === 'tr' ? `${clinic.name} Ana Sayfası` : `Back to ${clinic.name}`}
        </Link>

        <div className="flex items-center gap-3">
          {/* Lost Pet SOS Trigger */}
          <button
            onClick={() => setIsSosOpen(true)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-white bg-rose-600 hover:bg-rose-500 px-4 py-2.5 rounded-xl shadow-lg transition animate-pulse"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>{lang === 'tr' ? '🚨 Bu Dostumuzu Buldum (Kayıp SOS)' : '🚨 Found This Pet? Report SOS'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 px-4 py-2.5 rounded-xl shadow-lg transition"
          >
            <Printer className="w-4 h-4" />
            <span>{lang === 'tr' ? 'Yazdır / PDF İndir' : 'Print / Save PDF'}</span>
          </button>
        </div>
      </div>

      {/* Lost Pet SOS Modal */}
      {isSosOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative bg-slate-900 border-2 border-rose-500/80 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl text-white">
            <button
              onClick={() => setIsSosOpen(false)}
              className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {sosSent ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-white">
                  {lang === 'tr' ? 'Bildirim İletildi!' : 'SOS Alert Sent!'}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {lang === 'tr' 
                    ? `${passport.ownerName} (${passport.petName} sahibine) konumunuz ve iletişim numaranız WhatsApp üzerinden iletildi.`
                    : `Your current GPS coordinates and contact details have been dispatched to ${passport.ownerName} (${passport.petName}'s owner) via WhatsApp.`}
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={`tel:${clinic.emergencyPhone}`}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{lang === 'tr' ? `Kliniği Acil Hattan Ara (${clinic.emergencyPhone})` : `Call Clinic 24/7 Hotline (${clinic.emergencyPhone})`}</span>
                  </a>
                  <button
                    onClick={() => setIsSosOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
                  >
                    {lang === 'tr' ? 'Kapat' : 'Close'}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">
                      {lang === 'tr' ? `${passport.petName} Dostumuzu Buldunuz Mu?` : `Did You Find ${passport.petName}?`}
                    </h3>
                    <p className="text-xs text-rose-300 font-semibold">
                      {lang === 'tr' ? 'Çip No:' : 'Microchip:'} {passport.chipNumber}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mb-5 leading-relaxed">
                  {lang === 'tr'
                    ? 'Lütfen bilgilerinizi giriniz. Tek dokunuşla hayvan sahibine WhatsApp ve SMS ile kesin GPS konumunuz iletilecektir.'
                    : 'Please provide your details below. A single tap will dispatch your exact GPS coordinates directly to the pet owner via WhatsApp and SMS.'}
                </p>

                <form onSubmit={handleSendSos} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'tr' ? 'Adınız Soyadınız *' : 'Your Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={finderName}
                      onChange={(e) => setFinderName(e.target.value)}
                      placeholder={lang === 'tr' ? 'Ad Soyad' : 'Full Name'}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'tr' ? 'Telefon Numaranız *' : 'Your Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={finderPhone}
                      onChange={(e) => setFinderPhone(e.target.value)}
                      placeholder={lang === 'tr' ? '0532...' : '+1 (555)...'}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-slate-300">
                        {lang === 'tr' ? 'Bulunduğunuz Konum' : 'Your Current Location'}
                      </label>
                      <button
                        type="button"
                        onClick={handleGetLocation}
                        disabled={isLocating}
                        className="text-[11px] font-bold text-rose-400 hover:text-rose-300 inline-flex items-center gap-1"
                      >
                        <Navigation className="w-3 h-3" />
                        <span>{isLocating ? (lang === 'tr' ? 'Alınıyor...' : 'Locating...') : (lang === 'tr' ? 'GPS Konumu Al' : 'Get GPS Pin')}</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={finderLocation}
                      onChange={(e) => setFinderLocation(e.target.value)}
                      placeholder={lang === 'tr' ? 'Örn: Park Girişi, Cadde No' : 'e.g. Central Park entrance, Street address'}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{lang === 'tr' ? 'Sahibe Konumumu & Acil Bildirimi Gönder' : 'Send Location & SOS Alert to Owner'}</span>
                  </button>

                  <div className="pt-2 text-center">
                    <a
                      href={`tel:${clinic.emergencyPhone}`}
                      className="text-xs font-semibold text-slate-400 hover:text-slate-200 underline"
                    >
                      {lang === 'tr' ? `Veya Kliniği 7/24 Acil Numaradan Arayın: ${clinic.emergencyPhone}` : `Or Call Hospital 24/7 Hotline: ${clinic.emergencyPhone}`}
                    </a>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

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
                <span>{lang === 'tr' ? 'Resmi Doğrulanmış Sağlık Pasaportu' : 'Official Verified Digital Health Passport'}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                {lang === 'tr' ? 'Veteriner Hasta & Aşı Karnesi' : 'Veterinary Health & Vaccine Certificate'}
              </h1>
              <p className="text-xs text-slate-400">
                {lang === 'tr' ? 'Düzenleyen Klinik:' : 'Issuing Hospital:'} <strong>{clinic.name}</strong> &bull; {clinic.city}
              </p>
            </div>
          </div>

          <div className="p-3 bg-white rounded-2xl border-2 border-amber-500/40 shadow-lg text-center shrink-0">
            <div className="w-20 h-20 bg-slate-900 text-white flex flex-col items-center justify-center rounded-xl p-1 font-mono text-[10px] space-y-1">
              <QrCode className="w-10 h-10 text-emerald-400" />
              <span className="text-[9px] text-amber-300 font-bold tracking-tight">
                {lang === 'tr' ? 'KONTROL ET' : 'VERIFIED'}
              </span>
            </div>
            <p className="text-[10px] text-slate-600 font-bold mt-1">
              {lang === 'tr' ? 'QR KODU TARA' : 'SCAN QR CODE'}
            </p>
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
                  ({passport.petType === 'cat' ? (lang === 'tr' ? '🐱 Kedi' : '🐱 Feline') : passport.petType === 'dog' ? (lang === 'tr' ? '🐶 Köpek' : '🐶 Canine') : '🐾 Exotic'})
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
              <span className="text-slate-400 text-[11px] block font-semibold">
                {lang === 'tr' ? 'Mikroçip Numarası:' : 'Microchip ID:'}
              </span>
              <p className="font-mono text-sm font-black text-emerald-400">{passport.chipNumber}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">
                {lang === 'tr' ? 'Doğum Tarihi:' : 'Date of Birth:'}
              </span>
              <p className="font-bold text-white text-sm">{passport.birthDate}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">
                {lang === 'tr' ? 'Cinsiyet / Kısırlaştırma:' : 'Sex / Neuter Status:'}
              </span>
              <p className="font-bold text-white text-sm">
                {passport.gender === 'male' ? (lang === 'tr' ? 'Erkek ♂' : 'Male ♂') : (lang === 'tr' ? 'Dişi ♀' : 'Female ♀')} &bull; {passport.isNeutered ? (lang === 'tr' ? 'Kısır' : 'Neutered') : (lang === 'tr' ? 'Kısır Değil' : 'Intact')}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">
                {lang === 'tr' ? 'Vücut Ağırlığı:' : 'Body Weight:'}
              </span>
              <p className="font-bold text-white text-sm">{passport.weightKg} Kg</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">
                {lang === 'tr' ? 'Kan Grubu:' : 'Blood Group:'}
              </span>
              <p className="font-bold text-white text-sm">{passport.bloodType || (lang === 'tr' ? 'Belirtilmemiş' : 'Unspecified')}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 text-[11px] block font-semibold">
                {lang === 'tr' ? 'Düzenlenme Tarihi:' : 'Issue Date:'}
              </span>
              <p className="font-bold text-white text-sm">{passport.issuedAt.split('T')[0]}</p>
            </div>

            {/* Owner Details */}
            <div className="col-span-2 sm:col-span-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300 font-medium">{lang === 'tr' ? 'Hasta Sahibi:' : 'Owner:'} <strong>{passport.ownerName}</strong></span>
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
                  <span>{lang === 'tr' ? 'Klinik & Alerji Uyarıları:' : 'Clinical & Allergy Alerts:'}</span>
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
                <span>{lang === 'tr' ? 'Uygulanan Aşılar & Koruma Geçmişi' : 'Immunization & Vaccination Records'}</span>
              </h3>
              <p className="text-xs text-slate-400">
                {lang === 'tr' ? 'Resmi aşı kayıtları ve bir sonraki rapel uygulama tarihleri' : 'Official immunization dates and upcoming booster schedule'}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold text-emerald-400 bg-emerald-950 border border-emerald-800">
              {passport.vaccinations.length} {lang === 'tr' ? 'Kayıtlı Uygulama' : 'Recorded Vaccines'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">{lang === 'tr' ? 'Aşı Adı' : 'Vaccine Name'}</th>
                  <th className="py-3 px-3">{lang === 'tr' ? 'Uygulama Tarihi' : 'Administered'}</th>
                  <th className="py-3 px-3">{lang === 'tr' ? 'Sonraki Rapel Tarihi' : 'Next Due'}</th>
                  <th className="py-3 px-3">{lang === 'tr' ? 'Seri / Parti No' : 'Batch / Lot No'}</th>
                  <th className="py-3 px-3">{lang === 'tr' ? 'Uygulayan Hekim' : 'Veterinarian'}</th>
                  <th className="py-3 px-3 text-right">{lang === 'tr' ? 'Durum' : 'Status'}</th>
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
                          <span>{lang === 'tr' ? 'Tamamlandı' : 'Completed'}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-800/80">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{lang === 'tr' ? 'Zamanı Yaklaşıyor' : 'Upcoming Due'}</span>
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
            <p className="font-bold text-slate-300">{clinic.name} &bull; {lang === 'tr' ? 'Dijital Pasaport Sistemi' : 'Digital Pet Passport Ecosystem'}</p>
            <p>{lang === 'tr' ? '5996 Sayılı Veteriner Hizmetleri Kanunu ve Bakanlık PETVET sistemi uyumludur.' : 'Compliant with National Animal Health Identification Regulations and WSAVA Passport Standards.'}</p>
          </div>

          <div className="p-3 rounded-2xl border border-amber-500/40 bg-amber-950/20 text-center text-[11px] font-bold text-amber-300">
            <span>{lang === 'tr' ? '✓ DİJİTAL MÜHÜR & VETERİNER ONAYI' : '✓ DIGITAL CLINICAL SEAL & VETERINARY ENDORSEMENT'}</span>
            <span className="block text-[10px] text-slate-400 font-mono mt-0.5">KOD: VET-PASS-{passport.id.toUpperCase()}</span>
          </div>
        </div>

      </div>

    </div>
  );
};
