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
import { ClinicTenant, HealthPackage } from '@/lib/types';
import { Check, Sparkles, HeartHandshake, ShieldCheck, ArrowRight } from 'lucide-react';

interface HealthPackagesProps {
  clinic: ClinicTenant;
  onSelectPackage: (pkg: HealthPackage) => void;
}

const DEFAULT_PACKAGES: HealthPackage[] = [
  {
    id: 'pkg-1',
    name: 'Yavru İlk Yıl Aşı & Gelişim',
    targetAudience: '0-12 Aylık Kedi ve Köpekler',
    badge: 'En Çok Tercih Edilen',
    isPopular: true,
    features: [
      'Tüm Karma, Kuduz ve Lösemi Aşıları',
      'Mikroçip Uygulaması ve Resmi Bakanlık Kaydı',
      '3 Ayda Bir Düzenli İç-Dış Parazit Koruması',
      'Aylık Ücretsiz Gelişim & Beslenme Danışmanlığı',
      'İlk Aşı Karnesi & Dijital Takip Portalı'
    ]
  },
  {
    id: 'pkg-2',
    name: 'Yetişkin Kapsamlı Check-Up',
    targetAudience: '1-7 Yaş Arası Can Dostlarımız',
    badge: 'Koruyucu Hekimlik',
    isPopular: false,
    features: [
      '18 Parametre Tam Kan Sayımı (Hemogram)',
      'Karaciğer & Böbrek Biyokimya Profili',
      'Tüm Batın Ultrason Taraması',
      'Detaylı Ağız ve Diş Sağlığı Muayenesi',
      'Kardiyolojik Dinleme ve Tansiyon Ölçümü'
    ]
  },
  {
    id: 'pkg-3',
    name: 'Kıdemli (Senior) Konfor Bakım',
    targetAudience: '7 Yaş ve Üzeri Dostlarımız',
    badge: 'Yaşlılık Dönemi',
    isPopular: false,
    features: [
      'Eklem ve Omurga Radyolojik Kontrolü',
      'Tansiyon ve Kardiyak EKG Değerlendirmesi',
      'Tiroid & Hormon Profili Analizi',
      'Kişiselleştirilmiş İlaç ve Takviye Planı',
      'Özel Diyet ve Egzersiz Protokolü'
    ]
  }
];

export const HealthPackages: React.FC<HealthPackagesProps> = ({ clinic, onSelectPackage }) => {
  const packages = clinic.healthPackages && clinic.healthPackages.length > 0
    ? clinic.healthPackages
    : DEFAULT_PACKAGES;

  return (
    <section id="packages" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Koruyucu Sağlık Planları</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Şeffaf & Kapsamlı Sağlık Paketleri
          </h2>
          <p className="text-base text-slate-600">
            Hastalıklar oluşmadan önce önlem alın. Her yaş grubundaki dostlarımız için özel olarak hazırlanan koruyucu sağlık planlarımızla tanışın.
          </p>
        </div>

        {/* Packages Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between ${
                  pkg.isPopular
                    ? 'bg-white border-2 shadow-2xl scale-105 z-10'
                    : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg'
                }`}
                style={{
                  borderColor: pkg.isPopular ? clinic.theme.primaryColor : undefined
                }}
              >
                {pkg.isPopular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-md flex items-center gap-1.5"
                    style={{ backgroundColor: clinic.theme.primaryColor }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{pkg.badge || 'En Çok Tercih Edilen'}</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    {!pkg.isPopular && pkg.badge && (
                      <span className="inline-block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        {pkg.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-black text-slate-900">{pkg.name}</h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{pkg.targetAudience}</p>
                  </div>

                  <div className="space-y-3 border-t border-slate-100 pt-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Paket Kapsamı:</p>
                    <ul className="space-y-3">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${clinic.theme.primaryColor}15`, color: clinic.theme.primaryColor }}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-slate-100">
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className="w-full py-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-md active:scale-95"
                    style={{
                      backgroundColor: pkg.isPopular ? clinic.theme.primaryColor : '#0f172a',
                      color: '#ffffff'
                    }}
                  >
                    <span>Paket Randevusu Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
