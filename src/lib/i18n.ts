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
      toxicity: 'Toksisite & Zehir',
      travel: 'Yurt Dışı & Titre',
      bcs: 'Kondisyon & Kalori',
      dental: 'Diş Sağlığı',
      preOp: 'Cerrahi Rehberi',
      hospitalized: 'Yatan Hasta',
      lab: 'Tahliller',
      passport: 'Aşı Karnesi',
      pharmacy: 'Reçeteli Eczane',
      packages: 'Sağlık Paketleri',
      facilities: 'Tesislerimiz',
      doctors: 'Hekimlerimiz',
      reviews: 'Yorumlar',
      faq: 'S.S.S.',
      contact: 'İletişim',
      bookAppointment: 'Online Randevu Al',
      emergency: '7/24 Acil & Nöbetçi Veteriner Hattı:',
      emergencyShort: '7/24 Acil Hat',
      refill: 'Reçete Yenile',
      open: 'Açık',
      closed: 'Kapalı',
      emergencyPill: 'ACİL',
      abPill: 'AB',
      icuPill: 'YBÜ',
      labPill: 'LAB',
      qrPill: 'QR',
    },
    hero: {
      badge: 'Gelişmiş Klinik & Dijital Takip Altyapısı',
      emergencyBadge: '7/24 Kesintisiz Acil Müdahale ve Yoğun Bakım',
      workingHours: 'Hafta içi: 09:00 - 20:00',
      weekendHours: 'Hafta sonu: 10:00 - 18:00 (Acil 7/24)',
      whatsappQuick: 'WhatsApp ile Hızlı Ulaşın',
      addressLink: 'Klinik Konumuna Git',
      surgeryBadge: 'Ruhsatlı Steril Cerrahi Ameliyathane',
      intensiveCareBadge: 'Oksijen Destekli Yoğun Bakım Ünitesi',
      labBadge: '15 Dakikada Sonuç Veren Laboratuvar',
      bookConsultation: 'Online Randevu Al',
      callEmergency: '7/24 Acil Ara',
      liveOpenNow: 'Şu An Açık',
      onDutyNow: 'Nöbetçi Hekim Aktif',
    },
    emergency: {
      badge: 'Acil Triaj & Semptom Rehberi',
      title: 'Dostunuzda Bu Belirtilerden Biri Varsa Beklemeyin',
      subtitle: 'Dakikaların hayati önem taşıdığı durumlarda kliniğimize doğru yola çıkarken bizi arayın.',
      directCall: 'Doğrudan Acil Hattı Ara',
      immediateActionLabel: 'Acil Önlem:',
      guidanceLabel: 'Klinik Risk:',
      criticalBadge: 'Kritik Acil',
      callNotice: 'Yoldayken lütfen arayarak hastanın durumunu bildirin.',
      symptoms: [
        {
          id: 'tri-1',
          title: 'Sürekli Kusma veya Karın Şişliği',
          guidance: 'Özellikle köpeklerde mide torsiyonu (GDV) veya yabancı cisim tıkanıklığı dakikalar içinde ölümcül olabilir.',
          immediateAction: 'Su ve mama vermeyin. Kliniğe hareket ederken bizi yoldan arayarak haber verin.'
        },
        {
          id: 'tri-2',
          title: 'Yüksekten Düşme veya Trafik Kazası',
          guidance: 'Kedilerde yüksekten düşmelerde diyafram fıtığı ve iç kanama dışarıdan hiçbir yara olmadan gelişebilir.',
          immediateAction: 'Dostumuzu düz ve sert bir zemine yatırarak, boyun ve omurgasını bükmeden acile getirin.'
        },
        {
          id: 'tri-3',
          title: 'Hızlı & Kesik Nefes / Dilde Morarma',
          guidance: 'Dilde morarma (siyanoz) veya hırıltılı nefes, akciğer ödemi veya kalp yetmezliği acilidir.',
          immediateAction: 'Stres yaratmadan doğrudan kliniğimizin oksijen kabinine getirilmesi gerekmektedir.'
        },
        {
          id: 'tri-4',
          title: 'Zehirli Madde veya İlaç Yutma',
          guidance: 'Fare zehiri, parasetamol, zambak çiçeği, çikolata ve deterjan yutulması böbrek/karaciğer hasarı yapar.',
          immediateAction: 'Kusturmaya çalışmayın. Yutulan maddenin ambalajı veya fotoğrafı ile derhal kliniğe gelin.'
        }
      ]
    },
    services: {
      badge: 'Uzmanlık Alanlarımız',
      title: 'Tıbbi & Cerrahi Sağlık Hizmetleri',
      subtitle: 'Son teknoloji donanımımız ve şefkatli yaklaşımımızla dostunuzun tüm sağlık ihtiyaçları tek çatı altında.',
      categories: {
        all: 'Tüm Hizmetler',
        routine: 'Aşı & Koruyucu',
        surgery: 'Cerrahi Operasyonlar',
        laboratory: 'Röntgen & Laboratuvar',
        dental: 'Ağız & Diş',
      },
      durationMin: 'dk',
      bookBtn: 'Randevu Seç',
      directAppointment: 'Bu Hizmet İçin Randevu Al',
    },
    packages: {
      badge: 'Koruyucu Hekimlik',
      title: 'Dostunuzun Yaşam Evresine Özel Sağlık Paketleri',
      subtitle: 'Beklenmedik sağlık masraflarını önleyen, düzenli kontrolleri kapsayan avantajlı yıllık planlar.',
      popularBadge: 'En Çok Tercih Edilen',
      selectBtn: 'Bu Paketi Seç ve Randevu Al',
      packageIncludes: 'Paket Kapsamı:',
      plans: [
        {
          id: 'pkg-1',
          name: 'Yavru İlk Yıl Aşı & Gelişim',
          targetAudience: '0-12 Aylık Kedi ve Köpekler',
          badge: 'En Çok Tercih Edilen',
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
          features: [
            'Yıllık Tekrar Aşıları (Karma, Kuduz vb.)',
            'Tam Kan Sayımı (Hemogram) & 12 Parametre Biyokimya',
            'Dijital Akciğer ve Karın Röntgeni',
            'Detaylı Ağız, Diş ve Kulak Muayenesi',
            'Kalp Oskültasyonu & Tansiyon Ölçümü'
          ]
        },
        {
          id: 'pkg-3',
          name: 'Kıdemli Dostumuz Konfor Planı',
          targetAudience: '7 Yaş ve Üzeri Geriatrik Hastalar',
          badge: 'Geriatrik Bakım',
          features: [
            '6 Ayda Bir Kapsamlı Organ Fonksiyon Paneli',
            'Erken Böbrek (SDMA) ve Karaciğer Tarama Testleri',
            'Eklem Sağlığı ve Kireçlenme (Artrit) Değerlendirmesi',
            'Göz Tansiyonu & Kalp Eko Taraması',
            'Yaşa Uygun Özel Diyet ve Takviye Reçetesi'
          ]
        }
      ]
    },
    facilities: {
      badge: 'Klinik Standartlarımız',
      title: 'Modern Tıbbi Donanım & Konforlu Alanlar',
      subtitle: 'Dostlarımızın stressiz, hijyenik ve uluslararası standartlarda tedavi görmesi için tasarlandı.',
      items: [
        {
          badge: 'Stressiz Bakım',
          title: 'Kedilere Özel Muayene & Bekleme Odası',
          desc: 'Köpek kokusu ve sesinden tamamen izole, kedi feromonları (Feliway) ile sakinleştirilmiş Fear-Free ortam.'
        },
        {
          badge: 'ISO Standartı',
          title: 'HEPA Filtreli Steril Cerrahi Ameliyathane',
          desc: 'Pozitif basınçlı hava sirkülasyonu, gaz anestezisi cihazı ve çok parametreli hasta başı monitörü.'
        },
        {
          badge: 'Hızlı Teşhis',
          title: 'Dijital Röntgen (CR) & Renkli Doppler Ultrason',
          desc: 'Düşük radyasyonlu yüksek çözünürlüklü dijital görüntüleme ile dakikalar içinde teşhis ve raporlama.'
        }
      ]
    },
    doctors: {
      badge: 'Deneyimli Kadromuz',
      title: 'Dostunuzu Kendi Evladı Gibi Seven Uzman Hekimler',
      subtitle: 'Sürekli tıp eğitimleriyle güncel literatürü takip eden, şefkatli veteriner hekim kadromuz.',
      diplomaNo: 'Diploma No',
      bookDocBtn: 'Hekimden Randevu Al',
    },
    reviews: {
      badge: 'Hasta & Sahip Yorumları',
      title: 'Bizi Tercih Eden Patili Ailelerin Deneyimleri',
      averageSatisfaction: 'Ortalama Memnuniyet',
    },
    faq: {
      badge: 'Merak Edilenler',
      title: 'Sıkça Sorulan Sorular',
      subtitle: 'Klinik ziyaretiniz, aşılar ve operasyon öncesi süreçlerle ilgili tüm sorularınızın yanıtları.',
      stillQuestions: 'Sorunuz burada yok mu? Hekimimize doğrudan WhatsApp üzerinden danışabilirsiniz.',
    },
    bottomBanner: {
      title: 'Dostunuz İçin En İyi Bakımı Planlayın',
      desc: 'ailesi olarak koruyucu hekimlikten ileri cerrahiye her an yanınızdayız. Online randevunuzu şimdi oluşturun veya WhatsApp üzerinden hekimimize danışın.',
      bookBtn: 'Hemen Randevu Oluştur',
      whatsappBtn: 'WhatsApp İletişim Hattı',
    },
    footer: {
      rights: 'Tüm hakları saklıdır.',
      workingHoursTitle: 'Çalışma Saatlerimiz',
      emergencyNotice: '7/24 Kesintisiz Acil Müdahale',
      verifiedText: 'Ruhsatlı & Yetkili Veteriner Kliniği',
      developedBy: 'Created by 11hopem (11 Hopem Software Ltd. Şti.)',
    },
    floatingBar: {
      callNow: 'Acil Ara',
      bookOnline: 'Randevu Al',
      whatsapp: 'WhatsApp',
      openUntil: 'Klinik Açık',
    },
    booking: {
      title: 'Online Randevu Oluştur',
      step1: '1. Hizmet & Dostumuz',
      step2: '2. Hekim & Tarih',
      step3: '3. İletişim & Onay',
      petNameLabel: 'Dostumuzun Adı',
      petTypeLabel: 'Türü',
      serviceLabel: 'Almak İstediğiniz Hizmet',
      doctorLabel: 'Tercih Ettiğiniz Hekim',
      doctorAny: 'Fark Etmez (İlk Uygun Hekim)',
      dateLabel: 'Randevu Tarihi',
      timeLabel: 'Saat Aralığı',
      ownerNameLabel: 'Adınız Soyadınız',
      phoneLabel: 'Telefon Numaranız',
      notesLabel: 'Şikayet / Ek Notlar',
      nextBtn: 'Devam Et',
      backBtn: 'Geri',
      submitBtn: 'Randevuyu Onayla ve WhatsApp\'a Gönder',
      submitting: 'İşleniyor...',
      successTitle: 'Randevu Talebiniz Alındı!',
      successDesc: 'Talebiniz kliniğimize ulaştı. Hızlı onay ve randevu hatırlatması için WhatsApp üzerinden hekimimize bildirim gönderebilirsiniz.',
      openWhatsAppBtn: 'WhatsApp Onayı Gönder',
      closeBtn: 'Kapat',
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
      officialRegistry: 'T.C. Tarım ve Orman Bakanlığı PETVET Uyumlu',
    },
    bcs: {
      title: 'Vücut Kondisyon Skoru (BCS) & Kalori İhtiyacı',
      subtitle: 'WSAVA standartlarında ideal kilo ve günlük besin kalorisi hesaplayıcısı',
    },
    preOp: {
      title: 'Operasyon & Anestezi Öncesi Bilgilendirme',
      subtitle: 'Cerrahi müdahale öncesi güvenli hazırlık protokolü ve bilgilendirilmiş onam checklisti',
    },
    geoNotice: {
      detectedTr: 'Konumunuza göre Türkçe seçildi',
      detectedEn: 'Language automatically set to English based on your location',
      switchPrompt: 'Switch to English',
      dismiss: 'Tamam',
    },
    marquee: {
      emergencyHotline: '7/24 Acil Hat:',
      liveFeed: 'CANLI AKIŞ',
      topAnnouncements: [
        { icon: '🐾', text: 'Randevusuz Acil Giriş & Triaj Kabul Edilir' },
        { icon: '⏱️', text: 'Ortalama Acil Müdahale Süresi: 4 Dakika' },
        { icon: '💉', text: 'Aynı Gün Muayene & Aşı Randevusu' },
        { icon: '🔬', text: '15 Dakikada Dijital Kan Tahlili & Röntgen' },
        { icon: '🐱', text: 'Fear-Free® Strestiz Kedi Muayene Alanı' },
        { icon: '🐕', text: 'PETVET & ISO Standartlarında Çip Kayıt Noktası' },
        { icon: '🏥', text: 'HEPA Filtreli Pozitif Basınçlı Cerrahi Ameliyathane' },
      ],
      subHeaderFeed: [
        { icon: '🟢', text: 'AÇIK (09:00 - 20:00) — Rutin Muayene & Acil Kabul Ediliyor' },
        { icon: '🩺', text: '4 Uzman Veteriner Hekim & Yoğun Bakım Ekibi' },
        { icon: '🐱', text: 'Fear-Free® Ayrı Kedi Girişi & Bekleme Salonu' },
        { icon: '🏥', text: 'İzofluran Gaz Anestezi & Cerrahi Yoğun Bakım' },
        { icon: '💉', text: 'Kapsamlı Yavru & Yetişkin Koruyucu Sağlık Paketleri' },
        { icon: '⭐', text: '4.9 / 5.0 Google Onaylı 240+ Hasta Yorumu' },
        { icon: '💊', text: 'Orijinal Klinik Eczane & Reçeteli Medikal Diyetler' },
        { icon: '📱', text: 'Dijital Aşı Karnesi & QR Kayıp Pet Künyesi' },
        { icon: '🚗', text: 'Klinik Önü Özel Hasta Otoparkı & Vale Hizmeti' },
      ],
    }
  },

  en: {
    nav: {
      services: 'Services',
      toxicity: 'Toxicity Calc',
      travel: 'Travel & Titer',
      bcs: 'BCS & Calories',
      dental: 'Dental Health',
      preOp: 'Surgery Guide',
      hospitalized: 'ICU Vitals',
      lab: 'Lab Results',
      passport: 'Passport',
      pharmacy: 'Prescription Pharmacy',
      packages: 'Health Plans',
      facilities: 'Facilities',
      doctors: 'Veterinarians',
      reviews: 'Reviews',
      faq: 'FAQ',
      contact: 'Contact',
      bookAppointment: 'Book Appointment',
      emergency: '24/7 Emergency Hospital Hotline:',
      emergencyShort: '24/7 Emergency',
      refill: 'Refill Prescription',
      open: 'Open Now',
      closed: 'Closed',
      emergencyPill: 'URGENT',
      abPill: 'EU',
      icuPill: 'ICU',
      labPill: 'LAB',
      qrPill: 'QR',
    },
    hero: {
      badge: 'Advanced Veterinary Hospital & Digital Care',
      emergencyBadge: '24/7 Continuous Emergency & ICU Care',
      workingHours: 'Weekdays: 09:00 - 20:00',
      weekendHours: 'Weekends: 10:00 - 18:00 (24/7 Emergency)',
      whatsappQuick: 'Quick Chat via WhatsApp',
      addressLink: 'Get Directions',
      surgeryBadge: 'Certified Sterile Surgery Suite',
      intensiveCareBadge: 'Oxygen-Supported ICU Unit',
      labBadge: 'In-House Laboratory (Results in 15 mins)',
      bookConsultation: 'Book Online Appointment',
      callEmergency: 'Call Emergency 24/7',
      liveOpenNow: 'Open Now',
      onDutyNow: 'On-Duty Vet Active',
    },
    emergency: {
      badge: 'Emergency Triage & Symptom Guide',
      title: 'Do Not Wait If Your Pet Has Any of These Symptoms',
      subtitle: 'When minutes count, call our emergency hotline immediately while heading to our hospital.',
      directCall: 'Call Emergency Hotline Directly',
      immediateActionLabel: 'Immediate Action:',
      guidanceLabel: 'Clinical Risk:',
      criticalBadge: 'Critical Emergency',
      callNotice: 'Please call us while in transit so our ICU team is prepared upon arrival.',
      symptoms: [
        {
          id: 'tri-1',
          title: 'Persistent Vomiting or Abdominal Distension',
          guidance: 'In dogs, gastric dilatation-volvulus (GDV/bloat) or foreign body obstruction can be fatal within hours.',
          immediateAction: 'Withhold food and water. Call us immediately while en route to prepare the surgical theater.'
        },
        {
          id: 'tri-2',
          title: 'High-Rise Fall or Traffic Trauma',
          guidance: 'Cats falling from heights frequently sustain diaphragmatic hernias, pneumothorax, or internal bleeding with no external cuts.',
          immediateAction: 'Keep the patient flat on a firm surface, avoiding neck or spinal bending. Bring directly to ICU.'
        },
        {
          id: 'tri-3',
          title: 'Rapid / Labored Breathing or Cyanotic (Blue) Tongue',
          guidance: 'Cyanosis or open-mouth breathing in cats indicates acute pulmonary edema or severe congestive heart failure.',
          immediateAction: 'Minimize stress and transfer directly to our temperature-controlled oxygen therapy chamber.'
        },
        {
          id: 'tri-4',
          title: 'Toxic Ingestion or Medication Poisoning',
          guidance: 'Lilies (feline renal failure), paracetamol, rat bait, chocolate, or xylitol cause rapid organ shutdown.',
          immediateAction: 'Do NOT induce vomiting without veterinary instruction. Bring product packaging or photo immediately.'
        }
      ]
    },
    services: {
      badge: 'Medical Specialties',
      title: 'Comprehensive Veterinary Healthcare',
      subtitle: 'From preventive medicine to advanced laparoscopic surgery, compassionate veterinary medicine under one roof.',
      categories: {
        all: 'All Services',
        routine: 'Vaccines & Wellness',
        surgery: 'Surgical Procedures',
        laboratory: 'X-Ray & Laboratory',
        dental: 'Dentistry & Oral Health',
      },
      durationMin: 'mins',
      bookBtn: 'Select Service',
      directAppointment: 'Book Appointment for This Service',
    },
    packages: {
      badge: 'Preventive Care',
      title: 'Tailored Wellness Plans for Every Life Stage',
      subtitle: 'Comprehensive healthcare plans that eliminate unexpected costs and maintain lifelong vitality.',
      popularBadge: 'Most Popular Plan',
      selectBtn: 'Select Plan & Book',
      packageIncludes: 'Plan Inclusions:',
      plans: [
        {
          id: 'pkg-1',
          name: 'Puppy & Kitten First Year Wellness',
          targetAudience: '0-12 Months Cats & Dogs',
          badge: 'Most Popular',
          features: [
            'All Core Vaccines (DHPP/FVRCP, Rabies, FeLV)',
            'ISO Microchip Implantation & Official Registry',
            'Quarterly Broad-Spectrum Internal & External Parasite Defense',
            'Monthly Growth & Nutritional Development Consultations',
            'Digital Health Passport & Vaccination Tracker'
          ]
        },
        {
          id: 'pkg-2',
          name: 'Adult Comprehensive Annual Check-Up',
          targetAudience: '1-7 Years Companion Animals',
          badge: 'Preventive Healthcare',
          features: [
            'Annual Core Booster Vaccinations',
            'Complete Blood Count (CBC) & 12-Parameter Biochemistry Panel',
            'Digital Thoracic & Abdominal Radiographs',
            'Comprehensive Dental, Oral, and Otic Examination',
            'Cardiovascular Auscultation & Blood Pressure Assessment'
          ]
        },
        {
          id: 'pkg-3',
          name: 'Senior Pet Comfort & Longevity Plan',
          targetAudience: 'Geriatric Patients (7+ Years)',
          badge: 'Geriatric Comfort',
          features: [
            'Bi-annual Comprehensive Organ Function Blood Panels',
            'Early Renal (SDMA) & Hepatic Biomarker Screenings',
            'Orthopedic Osteoarthritis & Mobility Assessment',
            'Tonometry (Glaucoma) & Echocardiogram Screening',
            'Targeted Geriatric Nutrition & Mobility Prescription'
          ]
        }
      ]
    },
    facilities: {
      badge: 'Hospital Standards',
      title: 'State-of-the-Art Medical Equipment & Fear-Free Spaces',
      subtitle: 'Engineered to provide sterile, stress-free clinical care meeting international AAHA/WSAVA standards.',
      items: [
        {
          badge: 'Fear-Free Care',
          title: 'Dedicated Feline Examination & Waiting Lounge',
          desc: '100% canine-free zone with synthetic feline facial pheromone (Feliway) diffusers for calm consultations.'
        },
        {
          badge: 'ISO Cleanroom',
          title: 'HEPA-Filtered Positive Pressure Surgical Suite',
          desc: 'Isoflurane vaporizers, active patient warming, and continuous capnography/SpO2/ECG telemetry.'
        },
        {
          badge: 'Rapid Diagnostics',
          title: 'Digital Radiography (CR) & Color Doppler Ultrasound',
          desc: 'Ultra-low radiation high-resolution digital imaging yielding rapid diagnostic answers within 15 minutes.'
        }
      ]
    },
    doctors: {
      badge: 'Our Medical Team',
      title: 'Compassionate Veterinarians Treating Pets Like Family',
      subtitle: 'Board-certified and experienced veterinary professionals continuously committed to clinical excellence.',
      diplomaNo: 'License No',
      bookDocBtn: 'Book with Doctor',
    },
    reviews: {
      badge: 'Pet Parent Reviews',
      title: 'Real Experiences from Pet Families We Serve',
      averageSatisfaction: 'Average Satisfaction Score',
    },
    faq: {
      badge: 'Help & Knowledge',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about preparing for your visit, anesthesia fasting, and vaccination protocols.',
      stillQuestions: 'Have a question not listed here? Chat directly with our veterinary nursing staff via WhatsApp.',
    },
    bottomBanner: {
      title: 'Schedule World-Class Care for Your Best Friend',
      desc: 'Our team is here 24/7 for everything from routine preventive wellness to life-saving emergency intervention. Book your appointment online or reach our doctors via WhatsApp.',
      bookBtn: 'Book Appointment Online',
      whatsappBtn: 'Contact via WhatsApp',
    },
    footer: {
      rights: 'All rights reserved.',
      workingHoursTitle: 'Hospital Hours',
      emergencyNotice: '24/7 Continuous Emergency Care',
      verifiedText: 'Licensed & Accredited Veterinary Hospital',
      developedBy: 'Created by 11hopem (11 Hopem Software Ltd. Şti.)',
    },
    floatingBar: {
      callNow: 'Emergency Call',
      bookOnline: 'Book Visit',
      whatsapp: 'WhatsApp',
      openUntil: 'Hospital Open',
    },
    booking: {
      title: 'Schedule a Veterinary Visit',
      step1: '1. Service & Pet',
      step2: '2. Doctor & Date',
      step3: '3. Contact & Confirm',
      petNameLabel: 'Pet Name',
      petTypeLabel: 'Species',
      serviceLabel: 'Required Service',
      doctorLabel: 'Preferred Doctor',
      doctorAny: 'Any Available Veterinarian',
      dateLabel: 'Preferred Date',
      timeLabel: 'Preferred Time Slot',
      ownerNameLabel: 'Pet Parent Name',
      phoneLabel: 'Phone Number',
      notesLabel: 'Reason for Visit / Symptoms',
      nextBtn: 'Continue',
      backBtn: 'Back',
      submitBtn: 'Confirm Appointment & Send to WhatsApp',
      submitting: 'Processing...',
      successTitle: 'Appointment Request Received!',
      successDesc: 'Your appointment request has been recorded. To receive instant confirmation and reminder notices, you can dispatch the pre-formatted booking details directly to our clinic WhatsApp.',
      openWhatsAppBtn: 'Send WhatsApp Confirmation',
      closeBtn: 'Close',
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
      officialRegistry: 'Compliant with National Animal Identification Standards',
    },
    bcs: {
      title: 'Body Condition Score (BCS) & Calorie Calculator',
      subtitle: 'WSAVA standard body weight assessment and daily metabolic calorie calculator',
    },
    preOp: {
      title: 'Pre-Operative & Anesthesia Patient Guide',
      subtitle: 'Evidence-based pre-surgical fasting protocol and digital safety checklist',
    },
    geoNotice: {
      detectedTr: 'Konumunuza göre Türkçe seçildi',
      detectedEn: 'Language automatically set to English based on your location',
      switchPrompt: 'Türkçe\'ye Geç (TR)',
      dismiss: 'Dismiss',
    },
    marquee: {
      emergencyHotline: '24/7 Emergency Line:',
      liveFeed: 'LIVE FEED',
      topAnnouncements: [
        { icon: '🐾', text: 'Walk-ins & Urgent Triage Accepted 24/7' },
        { icon: '⏱️', text: 'Average Emergency Response Time: 4 Minutes' },
        { icon: '💉', text: 'Same-Day Exams & Preventive Care Appointments' },
        { icon: '🔬', text: '15-Minute Rapid On-Site Bloodwork & Radiography' },
        { icon: '🐱', text: 'Fear-Free® Certified Feline-Only Exam Suites' },
        { icon: '🐕', text: 'Official PETVET & ISO Microchip Registration' },
        { icon: '🏥', text: 'HEPA-Filtered Sterile Surgical Theaters' },
      ],
      subHeaderFeed: [
        { icon: '🟢', text: 'OPEN NOW (09:00 - 20:00) — Routine & Urgent Cases Accepted' },
        { icon: '🩺', text: '4 Board-Certified Veterinarians & ICU Medical Team' },
        { icon: '🐱', text: 'Fear-Free® Feline Friendly Entrance & Separate Waiting' },
        { icon: '🏥', text: 'Isoflurane Gas Anesthesia & Surgical Recovery Units' },
        { icon: '💉', text: 'Comprehensive Puppy, Kitten & Senior Wellness Plans' },
        { icon: '⭐', text: '4.9 / 5.0 Google Rating Across 240+ Verified Pet Parents' },
        { icon: '💊', text: 'In-Clinic Veterinary Pharmacy & Prescription Diets' },
        { icon: '📱', text: 'Digital Pet Passport & QR Code Lost Pet Recovery' },
        { icon: '🚗', text: 'Dedicated Patient Parking & Curbside Valet' },
      ],
    }
  }
};

export function getTranslation(locale: SupportedLocale = 'tr') {
  return TRANSLATIONS[locale] || TRANSLATIONS.tr;
}
