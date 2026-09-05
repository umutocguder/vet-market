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
import { ClinicTenant, ClinicService, StaffDoctor, PetType } from '@/lib/types';
import { X, Calendar, Clock, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  clinic: ClinicTenant;
  preselectedService?: ClinicService | null;
  preselectedDoctor?: StaffDoctor | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  clinic,
  preselectedService,
  preselectedDoctor,
}) => {
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<PetType>('cat');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [serviceId, setServiceId] = useState(preselectedService?.id || clinic.services[0]?.id || '');
  const [doctorId, setDoctorId] = useState(preselectedDoctor?.id || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('14:00 - 15:00');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
      // Post to internal API
      await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointmentPayload),
      });

      // Prepare WhatsApp message URL
      const textMessage = `*📅 YENİ RANDEVU TALEBİ*\n` +
        `🏥 *Klinik:* ${clinic.name}\n` +
        `🐾 *Hasta:* ${petName} (${petType.toUpperCase()})\n` +
        `👤 *Hasta Sahibi:* ${ownerName}\n` +
        `📞 *İletişim:* ${ownerPhone}\n` +
        `🩺 *Hizmet:* ${selectedServiceObj?.title || 'Genel Muayene'}\n` +
        `👨‍⚕️ *Hekim Tercihi:* ${selectedDoctorObj?.name || 'Fark etmez'}\n` +
        `🗓️ *Tarih & Saat:* ${preferredDate || 'En Uygun Tarih'} - ${preferredTimeSlot}\n` +
        (notes ? `📝 *Not:* ${notes}\n` : '') +
        `\nLütfen randevu onayını iletiniz.`;

      const waLink = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
      setWhatsAppUrl(waLink);
      setIsSuccess(true);
    } catch (err) {
      console.error('Booking submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {isSuccess ? 'Randevu Talebi Alındı' : 'Online Randevu Talebi'}
            </h3>
            <p className="text-xs text-slate-500">{clinic.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-black text-slate-900">Talebiniz Kliniğe İletildi!</h4>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                Randevu kaydınız oluşturuldu. Kliniğin WhatsApp hattı üzerinden hemen anında teyit alabilirsiniz.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp’tan Onay Al</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-3 px-6 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition text-sm"
              >
                Kapat
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Pet Type & Name */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Dostumuzun Türü</label>
                <select
                  value={petType}
                  onChange={(e) => setPetType(e.target.value as PetType)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="cat">Kedi 🐱</option>
                  <option value="dog">Köpek 🐶</option>
                  <option value="bird">Kuş 🦜</option>
                  <option value="exotic">Egzotik / Diğer 🐰</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Dostumuzun Adı *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Pamuk"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Owner Name & Phone */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Adınız Soyadınız *</label>
                <input
                  type="text"
                  required
                  placeholder="Ad Soyad"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Telefon Numaranız *</label>
                <input
                  type="tel"
                  required
                  placeholder="05XX XXX XX XX"
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Service & Doctor Selection */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hizmet Seçimi</label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {clinic.services.map((srv) => (
                    <option key={srv.id} value={srv.id}>{srv.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hekim Tercihi</label>
                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Fark Etmez / İlk Müsait</option>
                  {clinic.doctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>{doc.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Date & Time Slot */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tercih Edilen Tarih</label>
                <input
                  type="date"
                  value={preferredDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Zaman Aralığı</label>
                <select
                  value={preferredTimeSlot}
                  onChange={(e) => setPreferredTimeSlot(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2.5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="10:00 - 12:00">Sabah (10:00 - 12:00)</option>
                  <option value="13:00 - 16:00">Öğleden Sonra (13:00 - 16:00)</option>
                  <option value="17:00 - 20:00">Akşam (17:00 - 20:00)</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Özel Şikayet veya Notunuz</label>
              <textarea
                rows={2}
                placeholder="Örn: İştahsızlık var, aşı kartını getireceğiz vb."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition hover:opacity-90 active:scale-98 flex items-center justify-center gap-2"
                style={{ backgroundColor: clinic.theme.primaryColor }}
              >
                <Calendar className="w-4 h-4" />
                <span>{isSubmitting ? 'Kaydediliyor...' : 'Randevu Talebini Gönder'}</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
