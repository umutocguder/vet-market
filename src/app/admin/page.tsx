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
import { 
  ClinicTenant, 
  AppointmentRequest, 
  PetPassport, 
  ClinicProduct, 
  PetType,
  LabTestResult,
  PrescriptionRefillRequest,
  LostPetAlert
} from '@/lib/types';
import { 
  Building2, PlusCircle, ExternalLink, Sparkles, Phone, 
  MapPin, CheckCircle2, ShieldAlert, Palette, Calendar, 
  RefreshCw, ArrowRight, UserPlus, Stethoscope, QrCode, 
  ShoppingBag, Check, X, Clock, MessageCircle, AlertCircle,
  TrendingUp, Activity, Pill, AlertTriangle, FileText
} from 'lucide-react';
import { SalesPitchDeck } from '@/components/admin/SalesPitchDeck';

const PRESET_THEMES = [
  { name: 'Zümrüt Yeşili (Sağlık & Doğa)', primary: '#059669', hover: '#047857', secondary: '#0284c7', accent: '#f59e0b' },
  { name: 'Safir Mavisi (Cerrahi & Tıp)', primary: '#0284c7', hover: '#0369a1', secondary: '#6366f1', accent: '#ec4899' },
  { name: 'İndigo Moru (Modern & Prestij)', primary: '#6366f1', hover: '#4f46e5', secondary: '#06b6d4', accent: '#f59e0b' },
  { name: 'Gül & Mercan (Sıcak & Şefkat)', primary: '#e11d48', hover: '#be123c', secondary: '#f97316', accent: '#3b82f6' },
  { name: 'Teal & Turkuaz (Ferah & Temiz)', primary: '#0d9488', hover: '#0f766e', secondary: '#3b82f6', accent: '#eab308' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'pitch' | 'clinics' | 'crm' | 'passports' | 'labs' | 'refills' | 'products'>('pitch');
  const [tenants, setTenants] = useState<ClinicTenant[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRequest[]>([]);
  const [passports, setPassports] = useState<PetPassport[]>([]);
  const [products, setProducts] = useState<ClinicProduct[]>([]);
  const [labs, setLabs] = useState<LabTestResult[]>([]);
  const [refills, setRefills] = useState<PrescriptionRefillRequest[]>([]);
  const [lostAlerts, setLostAlerts] = useState<LostPetAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Clinic Form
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

  // Passport Form
  const [passPetName, setPassPetName] = useState('');
  const [passPetType, setPassPetType] = useState<PetType>('cat');
  const [passBreed, setPassBreed] = useState('');
  const [passChipNumber, setPassChipNumber] = useState('TR-990-');
  const [passBirthDate, setPassBirthDate] = useState('2023-01-01');
  const [passOwnerName, setPassOwnerName] = useState('');
  const [passOwnerPhone, setPassOwnerPhone] = useState('');
  const [passTenantSlug, setPassTenantSlug] = useState('pati-hayat');
  const [passVaccineName, setPassVaccineName] = useState('Karma Aşı (FVRCP)');

  // Product Form
  const [prodName, setProdName] = useState('');
  const [prodBrand, setProdBrand] = useState('Royal Canin Veterinary Diet');
  const [prodCondition, setProdCondition] = useState('Sindirim Hassasiyeti');
  const [prodPackage, setProdPackage] = useState('2 Kg');
  const [prodPrescription, setProdPrescription] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [tenantsRes, aptsRes, passRes, prodRes, labsRes, refillsRes, lostRes] = await Promise.all([
        fetch('/api/tenants'),
        fetch('/api/appointments'),
        fetch('/api/passports?tenantSlug=pati-hayat'),
        fetch('/api/products?tenantSlug=pati-hayat'),
        fetch('/api/lab-results?tenantSlug=pati-hayat'),
        fetch('/api/refills?tenantSlug=pati-hayat'),
        fetch('/api/lost-pet?tenantSlug=pati-hayat')
      ]);

      const tenantsData = await tenantsRes.json();
      const aptsData = await aptsRes.json();
      const passData = await passRes.json();
      const prodData = await prodRes.json();
      const labsData = await labsRes.json();
      const refillsData = await refillsRes.json();
      const lostData = await lostRes.json();

      if (tenantsData.tenants) setTenants(tenantsData.tenants);
      if (aptsData.appointments) setAppointments(aptsData.appointments);
      if (passData.passports) setPassports(passData.passports);
      if (prodData.products) setProducts(prodData.products);
      if (labsData.results) setLabs(labsData.results);
      if (refillsData.refills) setRefills(refillsData.refills);
      if (lostData.alerts) setLostAlerts(lostData.alerts);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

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

      if (res.ok) {
        setSuccessMessage(`Tebrikler! "${name}" kliniği saniyeler içinde yayına alındı.`);
        setName('');
        setSlug('');
        await fetchDashboardData();
      }
    } catch (err: any) {
      alert(err.message || 'Hata oluştu');
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateAptStatus = async (id: string, status: 'confirmed' | 'cancelled') => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePassport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        tenantSlug: passTenantSlug,
        petName: passPetName,
        petType: passPetType,
        breed: passBreed || 'Melez',
        chipNumber: passChipNumber,
        birthDate: passBirthDate,
        gender: 'female',
        isNeutered: true,
        photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
        weightKg: 4.5,
        ownerName: passOwnerName,
        ownerPhone: passOwnerPhone,
        ownerAddress: 'İstanbul',
        vaccinations: [
          {
            id: `vac-${Date.now()}`,
            name: passVaccineName,
            administeredDate: new Date().toISOString().split('T')[0],
            nextDueDate: '2027-09-20',
            batchNumber: 'VET-BAT-2026',
            veterinarianName: 'Klinik Sorumlu Hekimi',
            status: 'completed'
          }
        ]
      };

      const res = await fetch('/api/passports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccessMessage(`"${passPetName}" için resmi dijital pasaport başarıyla üretildi.`);
        setPassPetName('');
        setPassChipNumber('TR-990-');
        setPassOwnerName('');
        await fetchDashboardData();
      }
    } catch (err: any) {
      alert(err.message || 'Hata oluştu');
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        tenantSlug: 'pati-hayat',
        name: prodName,
        brand: prodBrand,
        category: 'prescription_diet',
        description: `${prodCondition} tedavisi için özel veteriner klinik formülü.`,
        targetCondition: prodCondition,
        packageSize: prodPackage,
        isPrescriptionOnly: prodPrescription,
        inStock: true,
      };

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccessMessage(`"${prodName}" klinik eczane vitrinine eklendi.`);
        setProdName('');
        await fetchDashboardData();
      }
    } catch (err: any) {
      alert(err.message || 'Hata oluştu');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-20">
      
      {/* Top Navbar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-black text-xl shadow-lg">
              V
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight">VetClinic Studio</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Enterprise Suite
                </span>
              </div>
              <p className="text-xs text-slate-400">Çok Kiracılı Veteriner Yönetim & Saha Portalı</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
            >
              Platform Vitrini
            </Link>
            <button
              onClick={fetchDashboardData}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              title="Verileri Yenile"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-slate-800 py-2">
          {[
            { key: 'pitch', label: '🚀 Saha Satış iPad Modu & ROI', icon: TrendingUp },
            { key: 'clinics', label: '1. Klinik Oluşturucu', icon: Building2 },
            { key: 'crm', label: `2. Randevu CRM (${appointments.length})`, icon: Calendar },
            { key: 'passports', label: `3. Dijital Pasaportlar (${passports.length})`, icon: QrCode },
            { key: 'labs', label: `4. Tahlil & Laboratuvar (${labs.length})`, icon: Activity },
            { key: 'refills', label: `5. Reçete & Kayıp Takibi (${refills.length + lostAlerts.length})`, icon: Pill },
            { key: 'products', label: `6. Reçeteli Eczane (${products.length})`, icon: ShoppingBag },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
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
              Kapat
            </button>
          </div>
        )}

        {/* TAB 0: SALES PITCH DECK & ROI */}
        {activeTab === 'pitch' && (
          <SalesPitchDeck
            tenants={tenants}
            onSelectTenantDemo={(slug) => window.open(`/${slug}`, '_blank')}
          />
        )}

        {/* TAB 1: CLINICS GENERATOR */}
        {activeTab === 'clinics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-emerald-600" />
                  <span>2 Dakikada Yeni Klinik Yayına Al</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Saha ziyaretindeyken hekimin karşısında formu doldurun, saniyesinde özel sitesi açılsın.
                </p>
              </div>

              <form onSubmit={handleCreateClinic} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Klinik Adı *</label>
                    <input
                      type="text"
                      required
                      placeholder="Örn: Dostlar Veteriner Kliniği"
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Web Adresi (Slug) *</label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">İl & İlçe</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="İl"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900"
                      />
                      <input
                        type="text"
                        placeholder="İlçe"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="text-sm rounded-xl border border-slate-200 px-3 py-2 text-slate-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Hattı</label>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2 text-slate-900"
                    />
                  </div>
                </div>

                {/* Theme Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Renk & Tasarım Teması</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PRESET_THEMES.map((th, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setSelectedThemeIdx(idx)}
                        className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                          selectedThemeIdx === idx ? 'border-slate-900 bg-slate-50 ring-2 ring-slate-900/10' : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: th.primary }} />
                          <span className="text-xs font-semibold">{th.name.split(' ')[0]}</span>
                        </div>
                        {selectedThemeIdx === idx && <CheckCircle2 className="w-4 h-4 text-slate-900" />}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isCreating}
                  className="w-full py-4 rounded-xl font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-xl transition active:scale-98"
                >
                  {isCreating ? 'Oluşturuluyor...' : 'Bu Kliniğin Sitesini Saniyede Yayına Al 🚀'}
                </button>
              </form>
            </div>

            {/* Live Clinics List */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-600" />
                <span>Yayındaki Canlı Klinikler ({tenants.length})</span>
              </h3>
              <div className="space-y-3">
                {tenants.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 bg-slate-50/60 transition flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.theme.primaryColor }} />
                        <h4 className="text-sm font-bold text-slate-900">{t.name}</h4>
                      </div>
                      <p className="text-xs text-slate-500">📍 {t.district}, {t.city}</p>
                    </div>
                    <Link
                      href={`/${t.slug}`}
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow"
                      style={{ backgroundColor: t.theme.primaryColor }}
                    >
                      Siteyi Gör
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPOINTMENTS & CRM */}
        {activeTab === 'crm' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-sky-600" />
                  <span>Randevu Talepleri & Hasta CRM</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Online toplanan hasta randevuları; tek tıkla onaylayın veya WhatsApp üzerinden onay mesajı iletin.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
                {appointments.length} Toplam Randevu
              </span>
            </div>

            {appointments.length === 0 ? (
              <p className="text-sm text-slate-400 py-12 text-center">Henüz randevu talebi bulunmuyor.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
                      <th className="py-3 px-3">Hasta & Tür</th>
                      <th className="py-3 px-3">Hasta Sahibi</th>
                      <th className="py-3 px-3">Tarih & Saat</th>
                      <th className="py-3 px-3">Şikayet / Not</th>
                      <th className="py-3 px-3">Durum</th>
                      <th className="py-3 px-3 text-right">CRM İşlemleri</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {appointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 px-3">
                          <p className="font-bold text-slate-900">{apt.petName}</p>
                          <span className="text-[11px] text-slate-400 capitalize">{apt.petType}</span>
                        </td>
                        <td className="py-3.5 px-3">
                          <p className="font-semibold text-slate-800">{apt.ownerName}</p>
                          <p className="text-slate-400 font-mono">{apt.ownerPhone}</p>
                        </td>
                        <td className="py-3.5 px-3">
                          <p className="font-bold text-slate-900">{apt.preferredDate}</p>
                          <p className="text-slate-500">{apt.preferredTimeSlot}</p>
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 max-w-xs truncate">
                          {apt.notes || '—'}
                        </td>
                        <td className="py-3.5 px-3">
                          <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase ${
                            apt.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                            apt.status === 'cancelled' ? 'bg-rose-100 text-rose-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {apt.status === 'confirmed' ? 'Onaylandı' : apt.status === 'cancelled' ? 'İptal' : 'Beklemede'}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-right space-x-2">
                          <a
                            href={`https://wa.me/${apt.ownerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Merhaba ${apt.ownerName}, ${apt.petName} için oluşturduğunuz ${apt.preferredDate} tarihli randevunuz onaylanmıştır.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp Teyit</span>
                          </a>

                          {apt.status !== 'confirmed' && (
                            <button
                              onClick={() => handleUpdateAptStatus(apt.id, 'confirmed')}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700"
                            >
                              Onayla
                            </button>
                          )}
                          {apt.status !== 'cancelled' && (
                            <button
                              onClick={() => handleUpdateAptStatus(apt.id, 'cancelled')}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-600 hover:bg-rose-50 border border-rose-200"
                            >
                              İptal
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: DIGITAL PASSPORTS */}
        {activeTab === 'passports' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-amber-500" />
                  <span>Yeni Dijital Pasaport & Aşı Karnesi Üret</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Hekim masasında 60 saniyede doldurup hastaya karekodlu dijital aşı pasaportu teslim edin.
                </p>
              </div>

              <form onSubmit={handleCreatePassport} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Dostumuzun Adı *</label>
                    <input
                      type="text"
                      required
                      placeholder="Örn: Pamuk"
                      value={passPetName}
                      onChange={(e) => setPassPetName(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tür</label>
                    <select
                      value={passPetType}
                      onChange={(e) => setPassPetType(e.target.value as PetType)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    >
                      <option value="cat">Kedi 🐱</option>
                      <option value="dog">Köpek 🐶</option>
                      <option value="exotic">Egzotik 🐰</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mikroçip Numarası *</label>
                    <input
                      type="text"
                      required
                      value={passChipNumber}
                      onChange={(e) => setPassChipNumber(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Irk / Cins</label>
                    <input
                      type="text"
                      placeholder="Örn: British Shorthair"
                      value={passBreed}
                      onChange={(e) => setPassBreed(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hasta Sahibi Adı *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ad Soyad"
                      value={passOwnerName}
                      onChange={(e) => setPassOwnerName(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Sahip Telefonu</label>
                    <input
                      type="tel"
                      placeholder="05XX XXX XX XX"
                      value={passOwnerPhone}
                      onChange={(e) => setPassOwnerPhone(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">İlk Kayıtlı Aşı</label>
                  <input
                    type="text"
                    value={passVaccineName}
                    onChange={(e) => setPassVaccineName(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-black text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-xl transition"
                >
                  Karekodlu Dijital Pasaportu Oluştur & Yayınla 🎫
                </button>
              </form>
            </div>

            {/* Passports List */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-amber-500" />
                <span>Kayıtlı Dijital Pasaportlar ({passports.length})</span>
              </h3>
              <div className="space-y-3">
                {passports.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 bg-slate-50 transition flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                        <img src={p.photoUrl} alt={p.petName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{p.petName} ({p.breed})</h4>
                        <p className="text-xs text-slate-500 font-mono">Çip: {p.chipNumber}</p>
                        <p className="text-[11px] text-slate-400">Sahip: {p.ownerName}</p>
                      </div>
                    </div>
                    <Link
                      href={`/${p.tenantSlug}/passport/${p.id}`}
                      target="_blank"
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow transition flex items-center gap-1"
                    >
                      <span>Pasaportu Aç</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRODUCTS & PHARMACY */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-emerald-600" />
                  <span>Klinik Eczane & Mama Ekle</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Reçeteli diyet veya vitamin takviyesi ekleyin, hastalar WhatsApp’tan sipariş versin.
                </p>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ürün Adı *</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Gastrointestinal Kedi Maması"
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Marka</label>
                  <input
                    type="text"
                    value={prodBrand}
                    onChange={(e) => setProdBrand(e.target.value)}
                    className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Şikayet</label>
                    <input
                      type="text"
                      value={prodCondition}
                      onChange={(e) => setProdCondition(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Ambalaj Boyutu</label>
                    <input
                      type="text"
                      value={prodPackage}
                      onChange={(e) => setProdPackage(e.target.value)}
                      className="w-full text-sm rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-xl transition"
                >
                  Ürünü Eczane Vitrinine Ekle
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-600" />
                <span>Kayıtlı Reçeteli Ürünler ({products.length})</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products.map((pr) => (
                  <div key={pr.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50 text-xs space-y-1">
                    <span className="font-bold text-[10px] uppercase text-emerald-700">{pr.brand}</span>
                    <h4 className="font-bold text-slate-900">{pr.name}</h4>
                    <p className="text-slate-500">🎯 {pr.targetCondition} &bull; {pr.packageSize}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: LAB RESULTS */}
        {activeTab === 'labs' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-sky-600" />
                  <span>Dijital Laboratuvar & Tahlil Sonuçları ({labs.length})</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Tam kan sayımı (Hemogram) ve biyokimya panelleri. Hasta sahipleri QR veya SMS bağlantısıyla anında inceler.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                      <th className="py-3 px-4">Rapor No</th>
                      <th className="py-3 px-4">Hasta & Tür</th>
                      <th className="py-3 px-4">Hasta Yakını</th>
                      <th className="py-3 px-4">Tetkik Tipi</th>
                      <th className="py-3 px-4">Tarih</th>
                      <th className="py-3 px-4">Sorumlu Hekim</th>
                      <th className="py-3 px-4 text-right">Rapor & İşlem</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {labs.map((lab) => (
                      <tr key={lab.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-4 px-4 font-mono font-bold text-slate-900">{lab.id}</td>
                        <td className="py-4 px-4">
                          <span className="font-bold text-slate-900 block">{lab.petName}</span>
                          <span className="text-[11px] text-slate-500">{lab.petType === 'cat' ? '🐈 Kedi' : '🐕 Köpek'}</span>
                        </td>
                        <td className="py-4 px-4 font-medium text-slate-700">{lab.ownerName}</td>
                        <td className="py-4 px-4 font-medium text-slate-800">{lab.testType}</td>
                        <td className="py-4 px-4 text-slate-500">{lab.testDate}</td>
                        <td className="py-4 px-4 text-slate-700">{lab.veterinarianName}</td>
                        <td className="py-4 px-4 text-right">
                          <Link
                            href={`/${lab.tenantSlug}/lab/${lab.id}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs border border-sky-200 transition"
                          >
                            <span>Raporu Aç</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: REFILLS & LOST PET ALERTS */}
        {activeTab === 'refills' && (
          <div className="space-y-8">
            {/* Lost Pet SOS Alerts */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-rose-950 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                    <span>🚨 Pati İmdat & Kayıp Hayvan Bildirimleri ({lostAlerts.length})</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tasmadaki QR kodu taratan vatandaşların GPS konumu ve acil iletişim bilgileri.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lostAlerts.map((alert) => (
                  <div key={alert.id} className="bg-white rounded-3xl p-6 border-2 border-rose-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                        {alert.status === 'reunited' ? '✓ Bulundu & Kavuştu' : 'Acil Aktif Bildirim'}
                      </span>
                      <span className="text-xs text-slate-400">{alert.reportedAt.split('T')[0]}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900">
                        Hasta: {alert.petName} (Pasaport: {alert.passportId})
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        <strong>Bulan Kişi:</strong> {alert.finderName} ({alert.finderPhone})
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        <strong>Konum:</strong> {alert.locationAddress || 'GPS Paylaşıldı'}
                      </p>
                      {alert.message && (
                        <p className="text-xs italic text-slate-500 mt-1">&ldquo;{alert.message}&rdquo;</p>
                      )}
                    </div>
                    <div className="pt-2 flex items-center gap-2 border-t border-slate-100">
                      <a
                        href={`tel:${alert.finderPhone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Bulanı Ara</span>
                      </a>
                      <a
                        href={`https://wa.me/${alert.finderPhone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs hover:bg-emerald-100 transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chronic Medication Refills */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <Pill className="w-5 h-5 text-emerald-600" />
                  <span>Reçeteli İlaç & Sürekli Mama Talepleri ({refills.length})</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Hasta sahiplerinin klinik eczanesinden teslim almak veya adrese kurye ile istemek için açtığı talepler.
                </p>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                      <th className="py-3 px-4">Talep No</th>
                      <th className="py-3 px-4">Hasta</th>
                      <th className="py-3 px-4">Hasta Yakını</th>
                      <th className="py-3 px-4">Talep Edilen İlaç / Mama</th>
                      <th className="py-3 px-4">Miktar</th>
                      <th className="py-3 px-4">Teslimat Tercihi</th>
                      <th className="py-3 px-4">Durum</th>
                      <th className="py-3 px-4 text-right">İşlem</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {refills.map((ref) => (
                      <tr key={ref.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-4 px-4 font-mono font-bold text-slate-900">{ref.id}</td>
                        <td className="py-4 px-4 font-bold text-slate-900">{ref.petName}</td>
                        <td className="py-4 px-4 text-slate-700">
                          {ref.ownerName}
                          <span className="block text-[11px] text-slate-400">{ref.ownerPhone}</span>
                        </td>
                        <td className="py-4 px-4 font-medium text-slate-900">{ref.medicationName}</td>
                        <td className="py-4 px-4 text-slate-600">{ref.quantity}</td>
                        <td className="py-4 px-4">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800">
                            {ref.deliveryOption === 'clinic_pickup' ? '🏥 Klinik Teslim' : '🚚 Adrese Kurye'}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            ref.status === 'ready' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {ref.status === 'ready' ? 'Hazırlandı' : 'Beklemede'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <a
                            href={`https://wa.me/${ref.ownerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Merhaba ${ref.ownerName}, ${ref.petName} için ${ref.medicationName} talebiniz hazırlanmıştır.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-sm"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Bilgilendir</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
