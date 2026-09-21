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
import { Pill, X, CheckCircle2, MessageCircle, AlertCircle, ShoppingBag, Truck, Building } from 'lucide-react';
import { ClinicTenant } from '@/lib/types';

interface PrescriptionRefillModalProps {
  tenant: ClinicTenant;
  isOpen: boolean;
  onClose: () => void;
  lang?: 'tr' | 'en';
}

const COMMON_PRESETS = [
  'NexGard Spectra (İç-Dış Parazit Çiğneme Tableti)',
  'Bravecto (3 Aylık Parazit Koruması)',
  'Apoquel (Dermatolojik Alerji Tedavisi)',
  'Cardalis / Vetmedin (Kardiyolojik Destek)',
  'Royal Canin Veterinary Diet Urinary S/O',
  'Hill’s Prescription Diet k/d Renal Care',
  'Glukozamin & Eklem Kondroprotektif',
  'Diğer Reçeteli İlaç / Mama'
];

export function PrescriptionRefillModal({ tenant, isOpen, onClose, lang = 'tr' }: PrescriptionRefillModalProps) {
  const [petName, setPetName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [passportId, setPassportId] = useState('');
  const [medicationName, setMedicationName] = useState(COMMON_PRESETS[0]);
  const [customMedication, setCustomMedication] = useState('');
  const [quantity, setQuantity] = useState('1 Kutu');
  const [deliveryOption, setDeliveryOption] = useState<'clinic_pickup' | 'home_delivery'>('clinic_pickup');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const finalMedication = medicationName.startsWith('Diğer') ? (customMedication || 'Özel Reçeteli Ürün') : medicationName;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName || !ownerPhone || !ownerName) {
      alert(lang === 'tr' ? 'Lütfen zorunlu alanları doldurunuz.' : 'Please fill in required fields.');
      return;
    }

    try {
      setIsSubmitting(true);

      // Save to store via API
      await fetch('/api/refills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantSlug: tenant.slug,
          petName,
          ownerName,
          ownerPhone,
          passportId: passportId || undefined,
          medicationName: finalMedication,
          quantity,
          deliveryOption,
          notes,
        })
      });

      setIsSuccess(true);

      // Open WhatsApp order
      const deliveryText = deliveryOption === 'clinic_pickup' 
        ? 'Kliniğe Gelip Teslim Alacağım' 
        : 'Adrese Kurye / Kargo İle Gönderim';

      const waMsg = `Merhaba ${tenant.name} Eczane Birimi,\nReçeteli İlaç / Sürekli Mama Yenileme Talebim:\n` +
        `🐾 Hasta: ${petName} ${passportId ? `(Pasaport: ${passportId})` : ''}\n` +
        `👤 Hasta Yakını: ${ownerName} (${ownerPhone})\n` +
        `💊 İlaç/Ürün: ${finalMedication}\n` +
        `📦 Miktar: ${quantity}\n` +
        `🚚 Teslimat Tercihi: ${deliveryText}\n` +
        `${notes ? `📝 Not: ${notes}\n` : ''}` +
        `Siparişi hazırlayıp uygunluk durumunda bilgi verebilir misiniz?`;

      const waUrl = `https://wa.me/${tenant.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
      window.open(waUrl, '_blank');
    } catch (err) {
      console.error('Failed to submit refill:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              {lang === 'tr' ? 'Reçete Talebiniz İletildi!' : 'Refill Request Received!'}
            </h3>
            <p className="text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
              {lang === 'tr'
                ? 'Talebiniz klinik eczanemize kaydedildi ve WhatsApp üzerinden eczane sorumlumuza yönlendirildi.'
                : 'Your refill request has been logged and forwarded to our pharmacy staff on WhatsApp.'}
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-all"
            >
              {lang === 'tr' ? 'Pencereyi Kapat' : 'Close Window'}
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Pill className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {lang === 'tr' ? 'Reçeteli İlaç & Mama Yenileme' : 'Prescription Refill Request'}
                </h3>
                <p className="text-xs text-slate-500">
                  {lang === 'tr' ? 'Kronik ilaç ve paraziter korumanızı sıraya girmeden temin edin' : 'Seamlessly refill chronic treatments & diet supplies'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'tr' ? 'Evcil Hayvan Adı *' : 'Pet Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Örn: Pamuk"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'tr' ? 'Pasaport / Çip No' : 'Passport / Microchip'}
                  </label>
                  <input
                    type="text"
                    value={passportId}
                    onChange={(e) => setPassportId(e.target.value)}
                    placeholder="Örn: pass-limon-001"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'tr' ? 'Adınız Soyadınız *' : 'Owner Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Ad Soyad"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'tr' ? 'Telefon Numaranız *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    placeholder="0532..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'tr' ? 'Talep Edilen Reçeteli Ürün *' : 'Prescription Item *'}
                </label>
                <select
                  value={medicationName}
                  onChange={(e) => setMedicationName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {COMMON_PRESETS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {medicationName.startsWith('Diğer') && (
                  <input
                    type="text"
                    required
                    placeholder={lang === 'tr' ? 'İlaç veya diyet mamasının tam adını yazınız' : 'Enter medication or diet name'}
                    value={customMedication}
                    onChange={(e) => setCustomMedication(e.target.value)}
                    className="w-full mt-2 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'tr' ? 'Miktar / Paket' : 'Quantity / Pack'}
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Örn: 1 Kutu / 2 Kg"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'tr' ? 'Teslimat Şekli' : 'Delivery Preference'}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('clinic_pickup')}
                      className={`px-2 py-1.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                        deliveryOption === 'clinic_pickup'
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      <Building className="w-3 h-3" />
                      <span>{lang === 'tr' ? 'Klinik' : 'Pickup'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('home_delivery')}
                      className={`px-2 py-1.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                        deliveryOption === 'home_delivery'
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      <Truck className="w-3 h-3" />
                      <span>{lang === 'tr' ? 'Kurye' : 'Courier'}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'tr' ? 'Özel Not / Hekime Mesaj' : 'Special Notes'}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'tr' ? 'Örn: Cumartesi 14:00’te almaya geleceğim' : 'Optional notes...'}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? (lang === 'tr' ? 'İletiliyor...' : 'Submitting...')
                    : (lang === 'tr' ? 'Talebi Oluştur & WhatsApp’tan Onayla' : 'Submit & Confirm via WhatsApp')}
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
