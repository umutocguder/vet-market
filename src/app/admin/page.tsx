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
import Link from 'next/link';
import { ClinicTenant, AppointmentRequest } from '@/lib/types';
import { 
  Building2, PlusCircle, ExternalLink, Sparkles, Phone, 
  MapPin, CheckCircle2, ShieldAlert, Palette, Calendar, 
  RefreshCw, ArrowRight, UserPlus, Stethoscope
} from 'lucide-react';

const PRESET_THEMES = [
  { name: 'Zümrüt Yeşili (Sağlık & Doğa)', primary: '#059669', hover: '#047857', secondary: '#0284c7', accent: '#f59e0b' },
  { name: 'Safir Mavisi (Cerrahi & Tıp)', primary: '#0284c7', hover: '#0369a1', secondary: '#6366f1', accent: '#ec4899' },
  { name: 'İndigo Moru (Modern & Prestij)', primary: '#6366f1', hover: '#4f46e5', secondary: '#06b6d4', accent: '#f59e0b' },
  { name: 'Gül & Mercan (Sıcak & Şefkat)', primary: '#e11d48', hover: '#be123c', secondary: '#f97316', accent: '#3b82f6' },
  { name: 'Teal & Turkuaz (Ferah & Temiz)', primary: '#0d9488', hover: '#0f766e', secondary: '#3b82f6', accent: '#eab308' },
];

export default function AdminDashboard() {
  const [tenants, setTenants] = useState<ClinicTenant[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [city, setCity] = useState('İstanbul');
  const [district, setDistrict] = useState('Kadıköy');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('+90 (212) 000 00 00');
  const [emergencyPhone, setEmergencyPhone] = useState('+90 (532) 000 00 00');
  const [whatsappNumber, setWhatsappNumber] = useState('905320000000');
  const [selectedThemeIdx, setSelectedThemeIdx] = useState(0);
  const [doctorName, setDoctorName] = useState('Dr. Vet. Hekim');
  const [doctorSpecialty, setDoctorSpecialty] = useState('Genel Cerrahi & Dahiliye');
  const [emergency247, setEmergency247] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [tenantsRes, aptsRes] = await Promise.all([
        fetch('/api/tenants'),
        fetch('/api/appointments')
      ]);

      const tenantsData = await tenantsRes.json();
      const aptsData = await aptsRes.json();

      if (tenantsData.tenants) setTenants(tenantsData.tenants);
      if (aptsData.appointments) setAppointments(aptsData.appointments);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Auto-generate slug from name
  const handleNameChange = (val: string) => {
    setName(val);
    const generated = val
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    setSlug(generated);
  };

  const handleCreateClinic = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setSuccessMessage(null);

    const themeObj = PRESET_THEMES[selectedThemeIdx];

    const payload = {
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
      tagline: tagline || `${district} Bölgesinin Güler Yüzlü Veteriner Kliniği`,
      description: `${name} olarak modern teşhis cihazları, hijyenik operasyon odası ve şefkatli yaklaşımımızla ${district} bölgesinde hizmetinizdeyiz.`,
      city,
      district,
      address: address || `${district} Merkez Mah. Atatürk Cad. No: 12`,
      phone,
      emergencyPhone,
      whatsappNumber,
      email: `iletisim@${slug}.com`,
      emergencyAvailable247: emergency247,
      theme: {
        primaryColor: themeObj.primary,
        primaryHoverColor: themeObj.hover,
        secondaryColor: themeObj.secondary,
        accentColor: themeObj.accent,
        backgroundColor: '#f8fafc',
        cardColor: '#ffffff',
        textColor: '#0f172a',
        borderRadius: '0.75rem',
      },
      doctors: [
        {
          id: `doc-${Date.now()}`,
          name: doctorName,
          title: 'Sorumlu Veteriner Hekim',
          specialty: doctorSpecialty,
          bio: 'Mesleki etik, güncel veteriner tıp protokolleri ve sevgi dolu yaklaşımla hastalarını kabul etmektedir.',
          photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
          diplomaNo: 'VET-TR-2026'
        }
      ]
    };

    try {
      const res = await fetch('/api/tenants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const resData = await res.json();

      if (res.ok) {
        setSuccessMessage(`Tebrikler! "${name}" kliniğinin web sitesi saniyeler içinde yayına alındı.`);
        setName('');
        setSlug('');
        setTagline('');
        setAddress('');
        await fetchDashboardData();
      } else {
        alert(resData.error || 'Oluşturulamadı');
      }
    } catch (err: any) {
      alert(err.message || 'Hata oluştu');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-20">
      {/* Top Navbar */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-xl shadow-lg">
              V
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight">VetClinic Studio</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Saha Satış & Admin Portalı
                </span>
              </div>
              <p className="text-xs text-slate-400">Tek Tıkla Yeni Klinik Web Sitesi Oluşturucu & Yönetim</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
            >
              Platform Vitrini
            </Link>
            <button
              onClick={fetchDashboardData}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              title="Yenile"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Quick Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Yayındaki Klinikler</p>
              <p className="text-2xl font-black text-slate-900">{tenants.length} Klinik</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Toplanan Randevular</p>
              <p className="text-2xl font-black text-slate-900">{appointments.length} Randevu</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Yayın Hızı</p>
              <p className="text-2xl font-black text-slate-900">&lt; 2 Dakika</p>
            </div>
          </div>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-sm font-bold">{successMessage}</p>
            </div>
            <button
              onClick={() => setSuccessMessage(null)}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 underline"
            >
              Tamam
            </button>
          </div>
        )}

        {/* Form and Live Tenants Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Col 1: Instant Clinic Generator (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-emerald-600" />
                  <span>2 Dakikada Yeni Klinik Yayına Al</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Saha ziyaretindeyken hekimin karşısında formu doldurun, saniyesinde özel sitesi açılsın.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateClinic} className="space-y-4">
              {/* Clinic Name & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Klinik Adı *</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Dostlar Veteriner Kliniği"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Web Adresi (Slug) *
                  </label>
                  <div className="flex items-center text-xs text-slate-500 rounded-xl border border-slate-200 px-3 py-2 bg-slate-50">
                    <span>/[slug] &rarr; &nbsp;</span>
                    <input
                      type="text"
                      required
                      placeholder="dostlar-veteriner"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-'))}
                      className="bg-transparent font-mono font-bold text-slate-900 focus:outline-none flex-1"
                    />
                  </div>
                </div>
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Slogan / Vurgu Cümlesi</label>
                <input
                  type="text"
                  placeholder="Örn: 7/24 Kesintisiz Sevgi ve İleri Cerrahi Sağlık Hizmeti"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* City & District & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">İl & İlçe</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="İl (Örn: Ankara)"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <input
                      type="text"
                      placeholder="İlçe (Örn: Çankaya)"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Açık Adres</label>
                  <input
                    type="text"
                    placeholder="Cadde, Sokak, No"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Phones & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Sabit Telefon</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">7/24 Acil Telefon</label>
                  <input
                    type="text"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Hattı</label>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Initial Doctor info */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <Stethoscope className="w-4 h-4 text-emerald-600" />
                  <span>Başhekim / Kurucu Hekim Bilgisi</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Hekim Adı Soyadı"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    className="text-sm rounded-xl border border-slate-200 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    placeholder="Uzmanlık Alanı"
                    value={doctorSpecialty}
                    onChange={(e) => setDoctorSpecialty(e.target.value)}
                    className="text-sm rounded-xl border border-slate-200 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Color Theme Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-slate-500" />
                  <span>Klinik Renk & Tasarım Teması</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PRESET_THEMES.map((th, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setSelectedThemeIdx(idx)}
                      className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                        selectedThemeIdx === idx
                          ? 'border-slate-900 bg-slate-50 shadow-sm ring-2 ring-slate-900/10'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 rounded-full shadow-inner"
                          style={{ backgroundColor: th.primary }}
                        />
                        <span className="text-xs font-semibold text-slate-800">{th.name}</span>
                      </div>
                      {selectedThemeIdx === idx && (
                        <CheckCircle2 className="w-4 h-4 text-slate-900" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 24/7 Checkbox */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="em247"
                  checked={emergency247}
                  onChange={(e) => setEmergency247(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <label htmlFor="em247" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Bu klinikte 7/24 Acil & Nöbetçi Hizmeti Bulunmaktadır (Üst acil barı aktif eder)
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isCreating}
                  className="w-full py-4 rounded-xl font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-xl transition active:scale-98 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>{isCreating ? 'Klinik Oluşturuluyor...' : 'Bu Kliniğin Sitesini Saniyede Yayına Al 🚀'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Col 2: Active Clinics & Live Links (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-slate-600" />
                  <span>Yayındaki Canlı Klinikler</span>
                </h3>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {tenants.length} Aktif
                </span>
              </div>

              {isLoading ? (
                <p className="text-xs text-slate-400 py-6 text-center">Yükleniyor...</p>
              ) : (
                <div className="space-y-3">
                  {tenants.map((t) => (
                    <div
                      key={t.id}
                      className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 bg-slate-50/60 transition group flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                            style={{ backgroundColor: t.theme.primaryColor }}
                          />
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition">
                            {t.name}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-500 font-medium">
                          📍 {t.district}, {t.city} &bull; {t.phone}
                        </p>
                        <div className="pt-1 flex items-center gap-1.5">
                          <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                            /{t.slug}
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/${t.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-sm transition hover:opacity-90 active:scale-95 shrink-0"
                        style={{ backgroundColor: t.theme.primaryColor }}
                      >
                        <span>Gör</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Appointments Feed */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sky-600" />
                  <span>Son Gelen Randevular</span>
                </h3>
                <span className="text-xs text-slate-400 font-medium">Canlı Bildirimler</span>
              </div>

              {appointments.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">Henüz randevu talebi bulunmuyor.</p>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {appointments.slice(0, 8).map((apt) => (
                    <div
                      key={apt.id}
                      className="p-3.5 rounded-xl border border-slate-100 bg-slate-50 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">
                          🐾 {apt.petName} ({apt.petType})
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-slate-600">
                        Sahibi: <strong>{apt.ownerName}</strong> ({apt.ownerPhone})
                      </p>
                      <p className="text-slate-500 font-mono text-[11px]">
                        🗓️ {apt.preferredDate} - {apt.preferredTimeSlot}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
