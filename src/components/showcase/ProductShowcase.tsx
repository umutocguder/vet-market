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
import { ClinicTenant, ClinicProduct, ProductCategory } from '@/lib/types';
import { ShoppingBag, MessageCircle, ShieldCheck, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

interface ProductShowcaseProps {
  clinic: ClinicTenant;
}

const DEFAULT_PRODUCTS: ClinicProduct[] = [
  {
    id: 'prod-1',
    tenantSlug: 'pati-hayat',
    name: 'Gastrointestinal Veteriner Diyet Kedi Maması',
    brand: 'Royal Canin Veterinary Diet',
    category: 'prescription_diet',
    description: 'Sindirim sistemi hassasiyeti, akut ishal ve gastrit vakalarında klinik hekim gözetiminde kullanılan yüksek sindirilebilir klinik mama.',
    targetCondition: 'Mide-Bağırsak İyileşmesi & Emilim',
    imageUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=400',
    isPrescriptionOnly: true,
    packageSize: '2 Kg Kuru Mama',
    inStock: true,
  },
  {
    id: 'prod-2',
    tenantSlug: 'pati-hayat',
    name: 'Prescription Diet c/d Multicare Feline',
    brand: "Hill's Pet Nutrition",
    category: 'prescription_diet',
    description: 'İdrar yolu sağlığını destekleyen, struvit taşlarının oluşumunu engelleyen ve erimesine yardımcı olan klinik formül.',
    targetCondition: 'İdrar Yolu (FLUTD) & Taş Önleme',
    imageUrl: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&q=80&w=400',
    isPrescriptionOnly: true,
    packageSize: '1.5 Kg Kuru Mama',
    inStock: true,
  },
  {
    id: 'prod-3',
    tenantSlug: 'pati-hayat',
    name: 'FortiFlora Probiyotik Takviyesi (30 Saşe)',
    brand: 'Purina Pro Plan Veterinary Supplements',
    category: 'supplement',
    description: 'Antibiyotik tedavisi veya stres sonrası bağırsak mikroflorasını hızla dengeleyen klinik probiyotik takviyesi.',
    targetCondition: 'Bağırsak Florası & İmmün Güçlendirme',
    imageUrl: 'https://images.unsplash.com/photo-1608248597359-21b93f114c62?auto=format&fit=crop&q=80&w=400',
    isPrescriptionOnly: false,
    packageSize: '30 x 1g Saşe',
    inStock: true,
  },
  {
    id: 'prod-4',
    tenantSlug: 'pati-hayat',
    name: 'Mobil & Fit Eklem Koruyucu Glukozamin Tablet',
    brand: "Dr. Clauder's",
    category: 'supplement',
    description: 'Glukozamin, kondroitin ve yeşil dudaklı midye özüyle kıkırdak ve eklem sıvısını güçlendirir; yaşlı veya büyük ırklar için idealdir.',
    targetCondition: 'Kalça Çıkığı & Eklem Rahatlığı',
    imageUrl: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=400',
    isPrescriptionOnly: false,
    packageSize: '60 Çiğneme Tableti',
    inStock: true,
  }
];

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ clinic }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const products = clinic.products && clinic.products.length > 0
    ? clinic.products
    : DEFAULT_PRODUCTS;

  const filtered = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleOrderWhatsApp = (prod: ClinicProduct) => {
    const text = `*📦 KLİNİK ÜRÜN & MAMA TALEBİ*\n` +
      `🏥 *Klinik:* ${clinic.name}\n` +
      `🏷️ *Ürün:* ${prod.name} (${prod.brand})\n` +
      `📦 *Ambalaj:* ${prod.packageSize}\n` +
      `🩺 *Kategori:* ${prod.isPrescriptionOnly ? 'Reçeteli Veteriner Diyeti' : 'Klinik Destek Ürünü'}\n` +
      `\nMerhaba, bu ürünü kliniğinizden temin etmek istiyorum. Stok durumunu teyit edebilir misiniz?`;

    const url = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(text)}`;
    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  };

  return (
    <section id="pharmacy" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200 shadow-sm">
            <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
            <span>Klinik Reçeteli Diyet & Eczane</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Veteriner Hekim Onaylı Diyetler & Takviyeler
          </h2>
          <p className="text-base text-slate-600">
            Dostunuzun tedavisine ve sağlığına özel reçeteli mamalar ve hekim onaylı vitamin takviyeleri. Kliniğimizden doğrudan güvenle temin edin.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {[
            { key: 'all', label: 'Tüm Ürünler' },
            { key: 'prescription_diet', label: 'Reçeteli Diyet Mamaları' },
            { key: 'supplement', label: 'Vitamin & Eklem Destekleri' },
          ].map((tab) => {
            const isActive = selectedCategory === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setSelectedCategory(tab.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
                style={{
                  backgroundColor: isActive ? clinic.theme.primaryColor : undefined
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Product Image & Badges */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100 p-4 flex items-center justify-center">
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  {prod.isPrescriptionOnly ? (
                    <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-lg shadow">
                      Reçeteli Klinik Diyeti
                    </div>
                  ) : (
                    <div className="absolute top-3 left-3 bg-emerald-500 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-lg shadow">
                      Klinik Takviyesi
                    </div>
                  )}
                  <span className="absolute bottom-3 right-3 text-[10px] font-bold bg-white/90 backdrop-blur px-2 py-0.5 rounded text-slate-600 border border-slate-200">
                    {prod.packageSize}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {prod.brand}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-emerald-700 transition">
                    {prod.name}
                  </h3>
                  <div className="pt-1">
                    <span className="inline-block text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      🎯 {prod.targetCondition}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 pt-1 leading-relaxed">
                    {prod.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => handleOrderWhatsApp(prod)}
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition flex items-center justify-center gap-2 active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Klinikten WhatsApp ile İste</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Prescription Guarantee Notice */}
        <div className="mt-12 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-900">Orijinal Ürün & Soğuk Zincir Garantisi</p>
              <p>Tüm mamalarımız ve medikal takviyelerimiz doğrudan yetkili distribütörlerden temin edilip iklimlendirilmiş ortamda muhafaza edilir.</p>
            </div>
          </div>
          <span className="font-bold text-emerald-700 shrink-0">
            ✓ Doğrudan Hekim Takibinde
          </span>
        </div>

      </div>
    </section>
  );
};
