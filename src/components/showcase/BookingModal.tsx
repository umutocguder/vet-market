/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { ClinicTenant, ClinicService, StaffDoctor, PetType, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { X, Calendar, CheckCircle2, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  clinic: ClinicTenant;
  preselectedService?: ClinicService | null;
  preselectedDoctor?: StaffDoctor | null;
  preselectedPackageName?: string | null;
  lang?: SupportedLocale;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  clinic,
  preselectedService,
  preselectedDoctor,
  preselectedPackageName,
  lang = 'tr',
}) => {
  const t = getTranslation(lang);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<PetType>('cat');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [serviceId, setServiceId] = useState(preselectedService?.id || clinic.services[0]?.id || '');
  const [doctorId, setDoctorId] = useState(preselectedDoctor?.id || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('14:00 - 15:00');
  const [notes, setNotes] = useState(preselectedPackageName ? `${lang === 'tr' ? 'Seçilen Paket' : 'Selected Plan'}: ${preselectedPackageName}` : '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setServiceId(preselectedService.id);
    }
    if (preselectedDoctor) {
      setDoctorId(preselectedDoctor.id);
    }
    if (preselectedPackageName) {
      setNotes(`${lang === 'tr' ? 'Seçilen Paket' : 'Selected Plan'}: ${preselectedPackageName}`);
    }
  }, [preselectedService, preselectedDoctor, preselectedPackageName, lang]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 1 && !petName) {
      alert(lang === 'tr' ? 'Lütfen dostumuzun adını giriniz.' : 'Please enter your pet name.');
      return;
    }
    if (step === 2 && !preferredDate) {
      alert(lang === 'tr' ? 'Lütfen randevu tarihi seçiniz.' : 'Please select an appointment date.');
      return;
    }
    setStep((prev) => (prev + 1) as 1 | 2 | 3);
  };

  const handleBack = () => {
    setStep((prev) => (prev - 1) as 1 | 2 | 3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !ownerPhone) {
      alert(lang === 'tr' ? 'Lütfen adınızı ve telefon numaranızı giriniz.' : 'Please enter your name and phone number.');
      return;
    }

    setIsSubmitting(true);

    const selectedServiceObj = clinic.services.find(s => s.id === serviceId);
    const selectedDoctorObj = clinic.doctors.find(d => d.id === doctorId);

    const appointmentPayload = {
      tenantSlug: clinic.slug,
      tenantId: clinic.id,
      petName,
      petType,
      ownerName,
      ownerPhone,
      serviceId,
      doctorId: doctorId || undefined,
      preferredDate: preferredDate || new Date().toISOString().split('T')[0],
      preferredTimeSlot,
      notes,
    };

    try {
      await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointmentPayload),
      });

      const textMessage = lang === 'tr'
        ? `*📅 YENİ RANDEVU TALEBİ*\n` +
          `🏥 *Klinik:* ${clinic.name}\n` +
          `🐾 *Hasta:* ${petName} (${petType.toUpperCase()})\n` +
          `👤 *Hasta Sahibi:* ${ownerName}\n` +
          `📞 *İletişim:* ${ownerPhone}\n` +
          `🩺 *Hizmet:* ${selectedServiceObj?.title || 'Genel Muayene'}\n` +
          `👨‍⚕️ *Hekim Tercihi:* ${selectedDoctorObj?.name || 'Fark etmez'}\n` +
          `🗓️ *Tarih & Saat:* ${preferredDate} - ${preferredTimeSlot}\n` +
          (notes ? `📝 *Not:* ${notes}\n` : '') +
          `\nLütfen randevu onayını iletiniz.`
        : `*📅 NEW APPOINTMENT REQUEST*\n` +
          `🏥 *Hospital:* ${clinic.name}\n` +
          `🐾 *Patient:* ${petName} (${petType.toUpperCase()})\n` +
          `👤 *Client:* ${ownerName}\n` +
          `📞 *Phone:* ${ownerPhone}\n` +
          `🩺 *Service:* ${selectedServiceObj?.title || 'Consultation'}\n` +
          `👨‍⚕️ *Doctor:* ${selectedDoctorObj?.name || 'Any available'}\n` +
          `🗓️ *Date & Time:* ${preferredDate} - ${preferredTimeSlot}\n` +
          (notes ? `📝 *Notes:* ${notes}\n` : '') +
          `\nPlease confirm this booking.`;

      const waLink = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
      setWhatsAppUrl(waLink);
      setIsSuccess(true);
    } catch (err) {
      console.error('Booking submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const PET_OPTIONS: { type: PetType; label: string; emoji: string }[] = [
    { type: 'cat', label: lang === 'tr' ? 'Kedi' : 'Cat', emoji: '🐱' },
    { type: 'dog', label: lang === 'tr' ? 'Köpek' : 'Dog', emoji: '🐶' },
    { type: 'bird', label: lang === 'tr' ? 'Kuş' : 'Bird', emoji: '🦜' },
    { type: 'exotic', label: lang === 'tr' ? 'Egzotik / Tavşan' : 'Exotic / Rabbit', emoji: '🐰' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/80">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {lang === 'tr' ? 'Hızlı & Kolay Rezervasyon' : 'Fast & Easy Online Booking'}
            </span>
            <h3 className="text-lg font-black text-slate-900 leading-tight">
              {isSuccess ? (lang === 'tr' ? 'Talebiniz Alındı! 🎉' : 'Request Received! 🎉') : t.booking.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar (when not success) */}
        {!isSuccess && (
          <div className="px-6 pt-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1">
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s <= step ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                />
                <span className="text-[10px] font-bold text-slate-400 block mt-1">
                  {s === 1 ? t.booking.step1 : s === 2 ? t.booking.step2 : t.booking.step3}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Modal Body */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-black text-slate-900">{t.booking.successTitle}</h4>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                {t.booking.successDesc}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1.5 font-medium text-slate-700">
              <p>🐾 <strong>{t.booking.petNameLabel}:</strong> {petName} ({petType.toUpperCase()})</p>
              <p>🗓️ <strong>{t.booking.dateLabel} & {t.booking.timeLabel}:</strong> {preferredDate} - {preferredTimeSlot}</p>
              <p>👤 <strong>{t.booking.ownerNameLabel}:</strong> {ownerName} ({ownerPhone})</p>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-xl transition active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.booking.openWhatsAppBtn}</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-3 px-6 rounded-xl font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition text-xs"
              >
                {t.booking.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Step 1: Pet Type & Name & Service */}
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    {t.booking.petTypeLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PET_OPTIONS.map((opt) => (
                      <button
                        type="button"
                        key={opt.type}
                        onClick={() => setPetType(opt.type)}
                        className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 ${
                          petType === opt.type
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20 shadow-sm'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className="text-2xl">{opt.emoji}</span>
                        <span className="text-xs font-bold">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.booking.petNameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'tr' ? 'Örn: Pamuk, Limon, Cesur' : 'e.g. Bella, Charlie, Milo'}
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.booking.serviceLabel}
                  </label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {clinic.services.map((srv) => (
                      <option key={srv.id} value={srv.id}>{srv.title}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full py-4 rounded-xl font-black text-white bg-slate-900 hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>{t.booking.nextBtn}: {lang === 'tr' ? 'Tarih & Hekim' : 'Date & Doctor'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time & Doctor Preference */}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.booking.dateLabel} *
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.booking.timeLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(lang === 'tr' 
                      ? ['Sabah (10:00 - 12:00)', 'Öğle (13:00 - 16:00)', 'Akşam (17:00 - 20:00)'] 
                      : ['Morning (10:00 - 12:00)', 'Afternoon (13:00 - 16:00)', 'Evening (17:00 - 20:00)']
                    ).map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setPreferredTimeSlot(slot)}
                        className={`p-2.5 rounded-xl border text-center text-xs font-bold transition ${
                          preferredTimeSlot === slot
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        {slot.split(' ')[0]}
                        <span className="block text-[10px] font-normal text-slate-400 mt-0.5">
                          {slot.substring(slot.indexOf('(') + 1, slot.indexOf(')'))}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.booking.doctorLabel}
                  </label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">{t.booking.doctorAny}</option>
                    {clinic.doctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="py-4 px-5 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition text-xs flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.booking.backBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 py-4 rounded-xl font-black text-white bg-slate-900 hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>{t.booking.nextBtn}: {lang === 'tr' ? 'İletişim Bilgileri' : 'Contact Details'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Owner info & Submit */}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.booking.ownerNameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'tr' ? 'Ad Soyad' : 'First & Last Name'}
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.booking.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={lang === 'tr' ? '05XX XXX XX XX' : '+1 (555) 000-0000'}
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.booking.notesLabel}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={lang === 'tr' ? 'Örn: Aşı takvimini getireceğiz, iştahsızlık var vb.' : 'e.g. Routine vaccination, lethargy, skin itching...'}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-4 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="py-4 px-5 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition text-xs flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.booking.backBtn}</span>
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-4 rounded-xl font-black text-white shadow-xl hover:opacity-95 transition flex items-center justify-center gap-2 active:scale-95"
                    style={{ backgroundColor: clinic.theme.primaryColor }}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{isSubmitting ? t.booking.submitting : t.booking.submitBtn}</span>
                  </button>
                </div>
              </div>
            )}

          </form>
        )}

      </div>
    </div>
  );
};
