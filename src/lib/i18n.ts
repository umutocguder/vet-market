/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { SupportedLocale } from './types';

export const TRANSLATIONS = {
  tr: {
    nav: {
      services: 'Hizmetler',
      doctors: 'Hekimlerimiz',
      packages: 'Sağlık Paketleri',
      calculator: 'Aşı & Yaş Hesaplayıcı',
      bcs: 'Kondisyon & Kalori',
      preOp: 'Cerrahi Rehberi',
      pharmacy: 'Reçeteli Eczane',
      reviews: 'Yorumlar',
      contact: 'İletişim',
      bookAppointment: 'Online Randevu Al',
      emergency: '7/24 Acil Hat',
      refill: 'Reçete Yenile',
    },
    hero: {
      badge: 'Gelişmiş Klinik & Dijital Takip Altyapısı',
      emergencyBadge: '7/24 Kesintisiz Acil Müdahale ve Yoğun Bakım',
      workingHours: 'Hafta içi',
      weekendHours: 'Hafta sonu',
      whatsappQuick: 'WhatsApp ile Hızlı Ulaşın',
      addressLink: 'Klinik Konumuna Git',
    },
    common: {
      dog: 'Köpek',
      cat: 'Kedi',
      bird: 'Kuş',
      exotic: 'Egzotik',
      other: 'Diğer',
      close: 'Kapat',
      submit: 'Gönder',
      back: 'Geri',
      details: 'Detaylar',
      verified: 'Onaylı Klinik',
      printPdf: 'Yazdır / PDF İndir',
    },
    passport: {
      title: 'Dijital Evcil Hayvan Sağlık Pasaportu',
      microchip: 'Mikroçip No',
      vaccines: 'Aşı & Parazit Kayıtları',
      nextDue: 'Gelecek Aşı',
      statusValid: 'Aşılar Güncel',
      statusOverdue: 'Gecikmiş Aşı',
      foundPetBtn: '🚨 Bu Evcil Hayvanı Buldum / Kayıp Bildir',
      vetAdvice: 'Hekim Klinik Notu',
    },
    bcs: {
      title: 'Vücut Kondisyon Skoru (BCS) & Kalori İhtiyacı',
      subtitle: 'WSAVA standartlarında ideal kilo ve günlük besin kalorisi hesaplayıcısı',
    },
    preOp: {
      title: 'Operasyon & Anestezi Öncesi Bilgilendirme',
      subtitle: 'Cerrahi müdahale öncesi güvenli hazırlık protokolü ve bilgilendirilmiş onam checklisti',
    }
  },
  en: {
    nav: {
      services: 'Services',
      doctors: 'Veterinarians',
      packages: 'Health Plans',
      calculator: 'Vaccine & Age Calculator',
      bcs: 'BCS & Calorie Calc',
      preOp: 'Pre-Op Surgery Guide',
      pharmacy: 'Prescription Pharmacy',
      reviews: 'Reviews',
      contact: 'Contact',
      bookAppointment: 'Book Appointment',
      emergency: '24/7 Emergency',
      refill: 'Refill Prescription',
    },
    hero: {
      badge: 'Advanced Veterinary Care & Digital Records',
      emergencyBadge: '24/7 Continuous Emergency & ICU Support',
      workingHours: 'Weekdays',
      weekendHours: 'Weekends',
      whatsappQuick: 'Quick Chat via WhatsApp',
      addressLink: 'Get Directions',
    },
    common: {
      dog: 'Dog',
      cat: 'Cat',
      bird: 'Bird',
      exotic: 'Exotic',
      other: 'Other',
      close: 'Close',
      submit: 'Submit',
      back: 'Back',
      details: 'Details',
      verified: 'Verified Practice',
      printPdf: 'Print / Save PDF',
    },
    passport: {
      title: 'Digital Pet Health & Vaccine Passport',
      microchip: 'Microchip ID',
      vaccines: 'Vaccination History',
      nextDue: 'Next Due',
      statusValid: 'Up to Date',
      statusOverdue: 'Overdue Vaccine',
      foundPetBtn: '🚨 Found This Pet? Report SOS',
      vetAdvice: 'Veterinarian Clinical Notes',
    },
    bcs: {
      title: 'Body Condition Score (BCS) & Calorie Calculator',
      subtitle: 'WSAVA standard body weight assessment and daily metabolic calorie calculator',
    },
    preOp: {
      title: 'Pre-Operative & Anesthesia Patient Guide',
      subtitle: 'Evidence-based pre-surgical fasting protocol and digital safety checklist',
    }
  }
};

export function getTranslation(locale: SupportedLocale = 'tr') {
  return TRANSLATIONS[locale] || TRANSLATIONS.tr;
}
