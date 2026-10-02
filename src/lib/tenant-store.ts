/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { 
  ClinicTenant, 
  AppointmentRequest, 
  PetPassport, 
  ClinicProduct,
  LabTestResult,
  PrescriptionRefillRequest,
  LostPetAlert,
  HospitalizedPatient,
  HospitalizedVitalLog,
  HospitalizedPatientStatus
} from './types.ts';
import { createStoreBackup } from './backup-service.ts';


const INITIAL_TENANTS: ClinicTenant[] = [
  {
    id: 'tenant-pati-hayat',
    slug: 'pati-hayat',
    name: 'Pati Hayat Veteriner Kliniği',
    tagline: 'Dostlarınızın Sağlığı, Bizim Önceliğimiz',
    description: 'Kadıköy Moda mevkiinde 10 yılı aşkın tecrübemiz, gelişmiş dijital röntgen, renkli doppler ultrason ve yoğun bakım ünitemizle 7/24 hizmetinizdeyiz.',
    city: 'İstanbul',
    district: 'Kadıköy',
    address: 'Caferağa Mah. Moda Cad. No: 42/A Kadıköy / İstanbul',
    phone: '+90 (216) 345 67 89',
    emergencyPhone: '+90 (532) 111 22 33',
    whatsappNumber: '905321112233',
    email: 'iletisim@patihayatvet.com',
    workingHoursWeekdays: '09:00 - 21:00',
    workingHoursWeekend: '10:00 - 19:00',
    emergencyAvailable247: true,
    ratingAverage: 4.9,
    reviewsCount: 184,
    theme: {
      primaryColor: '#059669', // Emerald
      primaryHoverColor: '#047857',
      secondaryColor: '#0284c7', // Sky blue
      accentColor: '#f59e0b', // Amber
      backgroundColor: '#f8fafc',
      cardColor: '#ffffff',
      textColor: '#0f172a',
      borderRadius: '1rem',
    },
    services: [
      {
        id: 'srv-1',
        title: 'Koruyucu Aşılama & Parazit Takibi',
        description: 'Karma aşı, kuduz, lösemi ve iç-dış parazit tedavilerinin uzman hekim gözetiminde dijital takvimi.',
        iconName: 'vaccine',
        durationMinutes: 20,
        category: 'routine',
      },
      {
        id: 'srv-2',
        title: 'Genel Muayene & Check-up',
        description: 'Kapsamlı fiziksel muayene, göz, kulak, lenf yumruları ve kardiyovasküler sistem taraması.',
        iconName: 'stethoscope',
        durationMinutes: 30,
        category: 'routine',
      },
      {
        id: 'srv-3',
        title: 'Cerrahi Operasyonlar & Kısırlaştırma',
        description: 'İzofluran gaz anestezisi, tam donanımlı steril ameliyathane ve post-op yoğun bakım takibi.',
        iconName: 'scalpel',
        durationMinutes: 90,
        category: 'surgery',
      },
      {
        id: 'srv-4',
        title: 'Ultrason & Dijital Radyoloji (Röntgen)',
        description: 'Yüksek çözünürlüklü dijital röntgen ve batın ultrasonu ile anında kesin tanı.',
        iconName: 'microscope',
        durationMinutes: 40,
        category: 'laboratory',
      },
      {
        id: 'srv-5',
        title: 'Ağız & Diş Sağlığı (Ultrasonik Detertraj)',
        description: 'Diş taşı temizliği, diş çekimi ve diş eti tedavisi.',
        iconName: 'teeth',
        durationMinutes: 45,
        category: 'dental',
      }
    ],
    doctors: [
      {
        id: 'doc-1',
        name: 'Uzm. Vet. Hek. Selin Öztürk',
        title: 'Kurucu Başhekim',
        specialty: 'İç Hastalıkları & Cerrahi',
        bio: 'İstanbul Üniversitesi Veteriner Fakültesi mezunu. 12 yıldır kedi ve köpek iç hastalıkları ve yumuşak doku cerrahisi alanında hizmet vermektedir.',
        photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
        diplomaNo: 'İST-VET-4491'
      },
      {
        id: 'doc-2',
        name: 'Vet. Hek. Caner Demir',
        title: 'Sorumlu Veteriner Hekim',
        specialty: 'Ortopedi & Anestezi',
        bio: 'Ankara Üniversitesi Veteriner Fakültesi mezunu. Gaz anestezisi, kırık cerrahisi ve koruyucu hekimlik üzerine odaklanmıştır.',
        photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
        diplomaNo: 'ANK-VET-8120'
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Merve K.',
        petName: 'Limon (Tekir Kedi)',
        rating: 5,
        comment: 'Gece acil kanamayla götürdük, anında müdahale ettiler. Selin Hoca ve ekibine minnettarız, çok ilgililer.',
        date: '2 gün önce'
      },
      {
        id: 'rev-2',
        author: 'Barış Y.',
        petName: 'Milo (Golden Retriever)',
        rating: 5,
        comment: 'Aşı takibini düzenli hatırlatıyorlar. Kliniğin hijyeni ve sakin atmosferi Milo’yu hiç korkutmadı.',
        date: '1 hafta önce'
      }
    ],
    stats: {
      satisfiedPatients: '8,400+',
      surgeryCount: '1,850+',
      experienceYears: '12 Yıl',
      emergencyResponseMinutes: '4 Dk'
    },
    facilities: [
      {
        id: 'fac-1',
        title: 'Kedi Dostu Ayrı Muayene & Bekleme Odası',
        description: 'Köpek kokusu ve havlamalarından tamamen yalıtılmış, Feliway feromon difüzörlü stressiz ortam.',
        badge: 'Fear-Free Certified',
        imageUrl: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'fac-2',
        title: 'İzofluran Gaz Anestezi & Steril Cerrahi',
        description: 'Hayati fonksiyonları anlık takip eden hasta monitörü ve laminar hava akımlı ameliyathane.',
        badge: 'ISO-Class 7',
        imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'fac-3',
        title: 'Renkli Doppler Ultrason & Dijital CR',
        description: 'Dakikalar içinde yüksek çözünürlüklü görüntüleme ve uzman hekim değerlendirmesi.',
        badge: 'Anında Kesin Tanı',
        imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600'
      }
    ],
    healthPackages: [
      {
        id: 'pkg-1',
        name: 'Yavru İlk Yıl Aşı & Gelişim Paketi',
        targetAudience: '0-12 Aylık Kedi ve Köpekler',
        badge: 'En Çok Tercih Edilen',
        isPopular: true,
        features: [
          'Tüm Karma, Kuduz ve Lösemi Aşıları',
          'Mikroçip Uygulaması ve Bakanlık Kaydı',
          '3 Ayda Bir İç-Dış Parazit Koruması',
          'Aylık Ücretsiz Gelişim & Beslenme Danışmanlığı',
          'İlk Aşı Karnesi & Dijital Takip'
        ]
      },
      {
        id: 'pkg-2',
        name: 'Yetişkin Kapsamlı Yıllık Check-Up',
        targetAudience: '1-7 Yaş Arası Can Dostlarımız',
        badge: 'Koruyucu Hekimlik',
        isPopular: false,
        features: [
          '18 Parametre Tam Kan Sayımı (Hemogram)',
          'Karaciğer ve Böbrek Biyokimya Profili',
          'Tüm Batın Ultrason Taraması',
          'Detaylı Ağız ve Diş Sağlığı Kontrolü',
          'Kardiyolojik Dinleme ve Tansiyon'
        ]
      },
      {
        id: 'pkg-3',
        name: 'Kıdemli (Senior) Konfor Bakım Paketi',
        targetAudience: '7 Yaş ve Üzeri Dostlarımız',
        badge: 'Yaşlılık Dönemi',
        isPopular: false,
        features: [
          'Eklem ve Omurga Radyolojik Kontrolü',
          'Tansiyon ve Kardiyak EKG Değerlendirmesi',
          'Tiroid & Hormon Profili',
          'Kişiselleştirilmiş İlaç ve Takviye Planı',
          'Özel Diyet ve Egzersiz Protokolü'
        ]
      }
    ],
    triageSymptoms: [
      {
        id: 'tri-1',
        title: 'Sürekli Kusma veya Şişkin Karın',
        severity: 'critical',
        guidance: 'Özellikle büyük ırk köpeklerde mide dönmesi (GDV) veya zehirlenme şüphesi olabilir.',
        immediateAction: 'Su ve mama vermeyi durdurun, kliniğe gelirken bizi yolda hemen arayın.'
      },
      {
        id: 'tri-2',
        title: 'Yüksekten Düşme veya Trafik Travması',
        severity: 'critical',
        guidance: 'Kedilerde iç kanama veya diyafram yırtılması dışarıdan hemen anlaşılmayabilir.',
        immediateAction: 'Dostumuzu sert ve düz bir zeminde, omurgayı bükmeden acil servisimize getirin.'
      },
      {
        id: 'tri-3',
        title: 'Hızlı & Hırıltılı Solunum / Dilde Morarma',
        severity: 'high',
        guidance: 'Solunum güçlüğü veya dilde siyanoz oksijen yetersizliği alarmıdır.',
        immediateAction: 'Stres yaratmadan kliniğimizin oksijen kabini için derhal yola çıkın.'
      }
    ],
    faqs: [
      {
        id: 'faq-1',
        question: 'Randevusuz acil hasta kabul ediyor musunuz?',
        answer: 'Evet. 7/24 nöbetçi veteriner hekim kadromuz acil vakaları bekleme olmaksızın triaj odamıza alarak anında müdahale etmektedir.',
        category: 'emergency'
      },
      {
        id: 'faq-2',
        question: 'Kısırlaştırma veya cerrahi operasyon öncesi ne yapmalıyım?',
        answer: 'Operasyondan en az 8-12 saat önce mama/katı gıda, 3 saat önce ise su alımı kesilmelidir. Rutin operasyonlar öncesi kan tahlili yapılır.',
        category: 'surgery'
      },
      {
        id: 'faq-3',
        question: 'Aşı randevusu için ne kadar süre önceden yazmalıyım?',
        answer: 'Online randevu sistemimizden aynı gün veya dilediğiniz bir tarihe anında rezervasyon oluşturabilirsiniz. WhatsApp onayınız 5 dakika içinde iletilir.',
        category: 'appointment'
      },
      {
        id: 'faq-4',
        question: 'Kedim kliniğe gelince çok stres oluyor, ne yapabiliriz?',
        answer: 'Kliniğimiz Kedi Dostu (Fear-Free) standarttadır. Kedi hastalarımız köpeklerden ayrı, feromon kokulu özel odalarda sakinleştirilerek muayene edilir.',
        category: 'routine'
      }
    ],
    socialLinks: {
      instagram: 'https://instagram.com/patihayatvet',
      googleMaps: 'https://maps.google.com'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'tenant-anadolu-vet',
    slug: 'anadolu-vet',
    name: 'Anadolu Veteriner Tıp Merkezi',
    tagline: '7/24 Kesintisiz Acil Tıp ve Yoğun Bakım',
    description: 'Ankara Çankaya bölgesinde tam teşekküllü biyokimya laboratuvarı, yoğun bakım üniteleri ve uzman cerrahi ekibimizle patili dostlarınıza dünya standardında sağlık hizmeti sunuyoruz.',
    city: 'Ankara',
    district: 'Çankaya',
    address: 'Gaziosmanpaşa Mah. Arjantin Cad. No: 18 Çankaya / Ankara',
    phone: '+90 (312) 444 88 99',
    emergencyPhone: '+90 (544) 999 00 11',
    whatsappNumber: '905449990011',
    email: 'info@anadoluvet.com.tr',
    workingHoursWeekdays: '24 Saat Açık',
    workingHoursWeekend: '24 Saat Açık',
    emergencyAvailable247: true,
    ratingAverage: 4.8,
    reviewsCount: 312,
    theme: {
      primaryColor: '#0284c7', // Sapphire / Sky Blue
      primaryHoverColor: '#0369a1',
      secondaryColor: '#6366f1', // Indigo
      accentColor: '#ec4899', // Pink / Coral
      backgroundColor: '#f8fafc',
      cardColor: '#ffffff',
      textColor: '#0f172a',
      borderRadius: '0.75rem',
    },
    services: [
      {
        id: 'srv-10',
        title: '7/24 Acil Müdahale & Travma Ünitesi',
        description: 'Trafik kazası, yüksekten düşme ve zehirlenme vakalarına anında oksijen kabini ve resüsitasyon desteği.',
        iconName: 'heart',
        durationMinutes: 30,
        category: 'surgery',
      },
      {
        id: 'srv-11',
        title: 'Tam Teşekküllü Kan & Biyokimya Laboratuvarı',
        description: '15 dakikada hemogram, biyokimya, CRP, hormon ve kan gazı analizi.',
        iconName: 'microscope',
        durationMinutes: 20,
        category: 'laboratory',
      },
      {
        id: 'srv-12',
        title: 'Kapsamlı Ortopedik Cerrahi',
        description: 'Çapraz bağ operasyonları, pin & plak uygulamaları ve kalça çıkığı operasyonları.',
        iconName: 'bone',
        durationMinutes: 120,
        category: 'surgery',
      }
    ],
    doctors: [
      {
        id: 'doc-10',
        name: 'Dr. Vet. Hek. Kerem Soydan',
        title: 'Cerrahi Bilimler Uzmanı',
        specialty: 'Ortopedi & Travmatoloji',
        bio: 'Veteriner cerrahi alanında doktoralı. Yurt içi ve yurt dışı ortopedik operasyon sertifikalarına sahip.',
        photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
        diplomaNo: 'ANK-VET-1934'
      }
    ],
    reviews: [
      {
        id: 'rev-10',
        author: 'Ahmet T.',
        petName: 'Çakıl (Terrier)',
        rating: 5,
        comment: 'Gece 3’te aradık, 10 dakikada hazır beklediler. Profesyonellikleri üst seviye.',
        date: '3 gün önce'
      }
    ],
    socialLinks: {
      instagram: 'https://instagram.com/anadoluvetankara',
      googleMaps: 'https://maps.google.com'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const INITIAL_PASSPORTS: PetPassport[] = [
  {
    id: 'pass-limon-001',
    tenantSlug: 'pati-hayat',
    petName: 'Limon',
    petType: 'cat',
    breed: 'Tekir / British Mix',
    chipNumber: 'TR-990-00012345678',
    birthDate: '2023-04-15',
    gender: 'female',
    isNeutered: true,
    photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    bloodType: 'A Rh+',
    weightKg: 4.3,
    ownerName: 'Merve Kaya',
    ownerPhone: '+90 (532) 111 22 33',
    ownerAddress: 'Kadıköy, Moda Cad. No: 12 İstanbul',
    medicalAlerts: ['Tavuk proteini alerjisi (Gastrointestinal diyet)', 'Mikroçip sol skapulada kayıtlı'],
    issuedAt: '2023-06-10T10:00:00.000Z',
    vaccinations: [
      {
        id: 'vac-1',
        name: 'Karma Aşı (FVRCP) Rapel',
        administeredDate: '2026-04-10',
        nextDueDate: '2027-04-10',
        batchNumber: 'NOBIVAC-B8491',
        veterinarianName: 'Uzm. Vet. Hek. Selin Öztürk',
        status: 'completed',
      },
      {
        id: 'vac-2',
        name: 'Kuduz Aşısı (Rabies)',
        administeredDate: '2026-05-15',
        nextDueDate: '2027-05-15',
        batchNumber: 'RABISIN-K7712',
        veterinarianName: 'Uzm. Vet. Hek. Selin Öztürk',
        status: 'completed',
      },
      {
        id: 'vac-3',
        name: 'İç & Dış Parazit Koruması',
        administeredDate: '2026-08-01',
        nextDueDate: '2026-11-01',
        batchNumber: 'BROADLINE-M091',
        veterinarianName: 'Vet. Hek. Caner Demir',
        status: 'completed',
      },
      {
        id: 'vac-4',
        name: 'Feline Lösemi (FeLV)',
        administeredDate: '2025-10-12',
        nextDueDate: '2026-10-12',
        batchNumber: 'PUREVAX-L9901',
        veterinarianName: 'Uzm. Vet. Hek. Selin Öztürk',
        status: 'due_soon',
      }
    ]
  },
  {
    id: 'pass-milo-002',
    tenantSlug: 'pati-hayat',
    petName: 'Milo',
    petType: 'dog',
    breed: 'Golden Retriever',
    chipNumber: 'TR-990-00098765432',
    birthDate: '2022-01-20',
    gender: 'male',
    isNeutered: true,
    photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400',
    bloodType: 'DEA 1.1 Pozitif',
    weightKg: 29.4,
    ownerName: 'Barış Yılmaz',
    ownerPhone: '+90 (533) 444 55 66',
    ownerAddress: 'Kadıköy, Bağdat Cad. No: 88 İstanbul',
    medicalAlerts: ['Hafif kalça displazisi takip ediliyor (Glukozamin takviyesi)'],
    issuedAt: '2022-03-15T09:30:00.000Z',
    vaccinations: [
      {
        id: 'vac-10',
        name: 'Karma Aşı (DHPPi-L)',
        administeredDate: '2026-02-14',
        nextDueDate: '2027-02-14',
        batchNumber: 'VANGUARD-V5541',
        veterinarianName: 'Vet. Hek. Caner Demir',
        status: 'completed',
      },
      {
        id: 'vac-11',
        name: 'Bronchine (Kennel Cough)',
        administeredDate: '2026-03-20',
        nextDueDate: '2027-03-20',
        batchNumber: 'BRONCH-C1092',
        veterinarianName: 'Vet. Hek. Caner Demir',
        status: 'completed',
      },
      {
        id: 'vac-12',
        name: 'Kuduz Aşısı (Rabies)',
        administeredDate: '2026-04-05',
        nextDueDate: '2027-04-05',
        batchNumber: 'RABISIN-K8810',
        veterinarianName: 'Uzm. Vet. Hek. Selin Öztürk',
        status: 'completed',
      }
    ]
  }
];

const INITIAL_PRODUCTS: ClinicProduct[] = [
  {
    id: 'prod-1',
    tenantSlug: 'pati-hayat',
    name: 'Gastrointestinal Veteriner Diyet Kedi Maması',
    brand: 'Royal Canin Veterinary Diet',
    category: 'prescription_diet',
    description: 'Akut ve kronik sindirim hassasiyeti, ishal ve gastrit durumlarında klinik gözetiminde kullanılan yüksek sindirilebilir formül.',
    targetCondition: 'Mide-Bağırsak Hassasiyeti & İyileşme',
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
    description: 'Kedilerde struvit taşlarının erimesi ve idrar yolu sağlığının korunması için özel klinik formül.',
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
    description: 'Antibiyotik tedavisi veya stres sonrası bağırsak mikroflorasını hızla onaran canlı probiyotik takviyesi.',
    targetCondition: 'Bağırsak Florası & İmmün Destek',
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
    description: 'Glukozamin, kondroitin ve yeşil dudaklı midye özüyle yaşlı veya büyük ırk köpeklerde eklem kıkırdak yapısını destekler.',
    targetCondition: 'Kalça Çıkığı & Eklem Sağlığı',
    imageUrl: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=400',
    isPrescriptionOnly: false,
    packageSize: '60 Çiğneme Tableti',
    inStock: true,
  }
];

const INITIAL_LAB_RESULTS: LabTestResult[] = [
  {
    id: 'lab-limon-001',
    tenantSlug: 'pati-hayat',
    passportId: 'pass-limon-001',
    petName: 'Limon',
    petType: 'dog',
    ownerName: 'Deniz Kaya',
    ownerPhone: '+90 (533) 123 45 67',
    testDate: '2026-08-15',
    veterinarianName: 'Uzm. Vet. Hek. Selin Öztürk',
    testType: 'Tam Kan Sayımı (Hemogram) & Karaciğer-Böbrek Biyokimyası',
    diagnosticSummary: 'Tüm hematolojik ve biyokimyasal parametreler normal fizyolojik sınırlardadır. Karaciğer enzim değerleri ve böbrek filtrasyonu mükemmel durumda.',
    clinicalAdvice: 'Yıllık koruyucu geriatri öncesi rutin kontrol başarıyla tamamlandı. Rutin kardiyo ve paraziter koruma takvimine devam edilmesi tavsiye edilir.',
    status: 'completed',
    createdAt: '2026-08-15T11:30:00Z',
    biomarkers: [
      { id: 'bm-1', name: 'Alyuvar (Eritrosit / RBC)', code: 'RBC', category: 'hemogram', value: 7.2, unit: 'M/µL', minRange: 5.5, maxRange: 8.5, status: 'normal', interpretation: 'Fizyolojik aralıkta, oksijen taşıma kapasitesi sağlıklı.' },
      { id: 'bm-2', name: 'Akyuvar (Lökosit / WBC)', code: 'WBC', category: 'hemogram', value: 9.4, unit: 'K/µL', minRange: 6.0, maxRange: 17.0, status: 'normal', interpretation: 'Enfeksiyon veya inflamasyon bulgusu yok.' },
      { id: 'bm-3', name: 'Hemoglobin (HGB)', code: 'HGB', category: 'hemogram', value: 16.1, unit: 'g/dL', minRange: 12.0, maxRange: 18.0, status: 'normal', interpretation: 'Normal.' },
      { id: 'bm-4', name: 'Trombosit (Platelet / PLT)', code: 'PLT', category: 'hemogram', value: 320, unit: 'K/µL', minRange: 175, maxRange: 500, status: 'normal', interpretation: 'Pıhtılaşma hücre sayısı dengeli.' },
      { id: 'bm-5', name: 'Alanin Aminotransferaz (ALT)', code: 'ALT', category: 'biochemistry', value: 42, unit: 'U/L', minRange: 10, maxRange: 100, status: 'normal', interpretation: 'Karaciğer parankim hasarı yok.' },
      { id: 'bm-6', name: 'Kan Üre Azotu (BUN)', code: 'BUN', category: 'biochemistry', value: 18, unit: 'mg/dL', minRange: 7, maxRange: 27, status: 'normal', interpretation: 'Böbrek süzme fonksiyonu optimum.' },
      { id: 'bm-7', name: 'Kreatinin (CREA)', code: 'CREA', category: 'biochemistry', value: 1.1, unit: 'mg/dL', minRange: 0.5, maxRange: 1.5, status: 'normal', interpretation: 'Böbrek glomerüler filtrasyon normal.' },
      { id: 'bm-8', name: 'Açlık Kan Şekeri (GLU)', code: 'GLU', category: 'biochemistry', value: 94, unit: 'mg/dL', minRange: 74, maxRange: 143, status: 'normal', interpretation: 'Glikoz metabolizması dengeli.' }
    ]
  },
  {
    id: 'lab-milo-002',
    tenantSlug: 'pati-hayat',
    passportId: 'pass-milo-002',
    petName: 'Milo',
    petType: 'cat',
    ownerName: 'Mert Aksoy',
    ownerPhone: '+90 (532) 987 65 43',
    testDate: '2026-09-02',
    veterinarianName: 'Vet. Hek. Caner Demir',
    testType: 'Kedi Renal & Üriner Takip Biyokimyası',
    diagnosticSummary: 'Böbrek ve elektrolit parametreleri genç kedi profiline uygun ve stabildir.',
    clinicalAdvice: 'Kısırlaştırılmış erkek kedilerde idrar yolu sağlığı için yaş mama tüketimi ve filtrelenmiş su pınarı kullanımı teşvik edilmelidir.',
    status: 'completed',
    createdAt: '2026-09-02T15:00:00Z',
    biomarkers: [
      { id: 'bm-9', name: 'Kan Üre Azotu (BUN)', code: 'BUN', category: 'biochemistry', value: 26, unit: 'mg/dL', minRange: 16, maxRange: 36, status: 'normal', interpretation: 'Normal.' },
      { id: 'bm-10', name: 'Kreatinin (CREA)', code: 'CREA', category: 'biochemistry', value: 1.5, unit: 'mg/dL', minRange: 0.8, maxRange: 2.4, status: 'normal', interpretation: 'Stabil.' },
      { id: 'bm-11', name: 'İnorganik Fosfor (PHOS)', code: 'PHOS', category: 'biochemistry', value: 4.5, unit: 'mg/dL', minRange: 3.1, maxRange: 7.5, status: 'normal', interpretation: 'Normal.' },
      { id: 'bm-12', name: 'Alanin Aminotransferaz (ALT)', code: 'ALT', category: 'biochemistry', value: 58, unit: 'U/L', minRange: 12, maxRange: 130, status: 'normal', interpretation: 'Karaciğer sağlıklı.' }
    ]
  }
];

const INITIAL_REFILLS: PrescriptionRefillRequest[] = [
  {
    id: 'refill-101',
    tenantSlug: 'pati-hayat',
    petName: 'Limon',
    ownerName: 'Deniz Kaya',
    ownerPhone: '+90 (533) 123 45 67',
    passportId: 'pass-limon-001',
    medicationName: 'NexGard Spectra Çiğneme Tableti (15-30 kg)',
    quantity: '1 Kutu (3 Tablet)',
    deliveryOption: 'clinic_pickup',
    notes: 'Aylık rutin iç-dış parazit dozu için reçete yenilemesi',
    status: 'ready',
    createdAt: '2026-09-20T10:15:00Z'
  }
];

const INITIAL_LOST_PET_ALERTS: LostPetAlert[] = [
  {
    id: 'lost-101',
    passportId: 'pass-limon-001',
    tenantSlug: 'pati-hayat',
    petName: 'Limon',
    finderName: 'Ahmet Yılmaz',
    finderPhone: '+90 (542) 987 65 43',
    locationAddress: 'Moda Parkı Girişi, Kadıköy / İstanbul',
    message: 'Tasmadaki QR kodu tarattım, dostunuz burada güvende.',
    reportedAt: '2026-09-18T16:40:00Z',
    status: 'reunited'
  }
];

const INITIAL_HOSPITALIZED_PATIENTS: HospitalizedPatient[] = [
  {
    id: 'hosp-limon-001',
    tenantSlug: 'pati-hayat',
    passportId: 'pass-limon-001',
    petName: 'Limon',
    petType: 'dog',
    breed: 'Golden Retriever',
    ownerName: 'Deniz Kaya',
    ownerPhone: '+90 (533) 123 45 67',
    admissionDate: '2026-09-20 09:30',
    estimatedDischargeDate: '2026-09-22 17:00',
    diagnosis: 'Yumuşak Doku Cerrahi Operasyonu (Lipom Rezeksiyonu) & Post-Op İzlem',
    attendingVeterinarian: 'Uzm. Vet. Hek. Selin Öztürk',
    cageNumber: 'YB-04 (Yoğun Bakım Ünitesi)',
    status: 'recovering',
    visitingHours: '14:00 - 16:00 & 19:00 - 20:30',
    vitals: [
      {
        id: 'vit-1',
        recordedAt: '14:00',
        temperatureC: 38.4,
        heartRateBpm: 110,
        respirationRate: 24,
        spo2Percent: 98,
        bloodPressure: '120/80 mmHg',
        nurseName: 'Hem. Elif Yılmaz'
      },
      {
        id: 'vit-2',
        recordedAt: '10:30',
        temperatureC: 38.2,
        heartRateBpm: 118,
        respirationRate: 26,
        spo2Percent: 97,
        bloodPressure: '125/82 mmHg',
        nurseName: 'Hem. Elif Yılmaz'
      }
    ],
    notes: [
      {
        id: 'note-1',
        recordedAt: '14:15',
        note: 'Hastamız anestezi etkisini tamamen atlattı. Duruşu stabil, az miktarda su içti. Serum infüzyonu devam ediyor.',
        author: 'Hem. Elif Yılmaz',
        category: 'vitals'
      },
      {
        id: 'note-2',
        recordedAt: '11:00',
        note: 'Cerrahi dikiş hattı kuru ve temiz. Ağrı kesici analjezik dozu uygulandı, istirahat ediyor.',
        author: 'Uzm. Vet. Hek. Selin Öztürk',
        category: 'medication'
      }
    ]
  }
];

class TenantStore {
  private tenants: Map<string, ClinicTenant> = new Map();
  private appointments: AppointmentRequest[] = [];
  private passports: Map<string, PetPassport> = new Map();
  private products: Map<string, ClinicProduct[]> = new Map();
  private labResults: Map<string, LabTestResult> = new Map();
  private refillRequests: PrescriptionRefillRequest[] = [];
  private lostPetAlerts: LostPetAlert[] = [];
  private hospitalizedPatients: Map<string, HospitalizedPatient> = new Map();

  constructor() {
    INITIAL_TENANTS.forEach(tenant => {
      this.tenants.set(tenant.slug, tenant);
    });

    INITIAL_PASSPORTS.forEach(passport => {
      this.passports.set(passport.id, passport);
    });

    INITIAL_PRODUCTS.forEach(product => {
      const list = this.products.get(product.tenantSlug) || [];
      list.push(product);
      this.products.set(product.tenantSlug, list);
    });

    INITIAL_LAB_RESULTS.forEach(lab => {
      this.labResults.set(lab.id, lab);
    });

    INITIAL_HOSPITALIZED_PATIENTS.forEach(hosp => {
      this.hospitalizedPatients.set(hosp.id, hosp);
    });

    this.refillRequests = [...INITIAL_REFILLS];
    this.lostPetAlerts = [...INITIAL_LOST_PET_ALERTS];
  }

  public getAllTenants(): ClinicTenant[] {
    return Array.from(this.tenants.values());
  }

  public getTenantBySlug(slug: string): ClinicTenant | undefined {
    return this.tenants.get(slug);
  }

  public createTenant(data: Partial<ClinicTenant> & { name: string; slug: string }): ClinicTenant {
    const slug = data.slug.toLowerCase().trim().replace(/[^a-z0-9-_]/g, '-');
    
    if (this.tenants.has(slug)) {
      throw new Error(`A clinic with slug "${slug}" already exists.`);
    }

    const newTenant: ClinicTenant = {
      id: `tenant-${Date.now()}`,
      slug,
      name: data.name,
      tagline: data.tagline || 'Modern Veteriner Sağlık Hizmetleri',
      description: data.description || `${data.name} olarak can dostlarımızın sağlığı için modern teknoloji ve şefkatle hizmet veriyoruz.`,
      logoUrl: data.logoUrl,
      heroImageUrl: data.heroImageUrl,
      city: data.city || 'İstanbul',
      district: data.district || 'Merkez',
      address: data.address || 'Klinik Adresi',
      phone: data.phone || '+90 (212) 000 00 00',
      emergencyPhone: data.emergencyPhone || '+90 (500) 000 00 00',
      whatsappNumber: data.whatsappNumber ? data.whatsappNumber.replace(/[^0-9]/g, '') : '905000000000',
      email: data.email || 'info@klinik.com',
      workingHoursWeekdays: data.workingHoursWeekdays || '09:00 - 20:00',
      workingHoursWeekend: data.workingHoursWeekend || '10:00 - 18:00',
      emergencyAvailable247: data.emergencyAvailable247 ?? true,
      ratingAverage: data.ratingAverage || 5.0,
      reviewsCount: data.reviewsCount || 1,
      theme: {
        primaryColor: data.theme?.primaryColor || '#059669',
        primaryHoverColor: data.theme?.primaryHoverColor || '#047857',
        secondaryColor: data.theme?.secondaryColor || '#0284c7',
        accentColor: data.theme?.accentColor || '#f59e0b',
        backgroundColor: data.theme?.backgroundColor || '#f8fafc',
        cardColor: data.theme?.cardColor || '#ffffff',
        textColor: data.theme?.textColor || '#0f172a',
        borderRadius: data.theme?.borderRadius || '0.75rem',
      },
      services: data.services && data.services.length > 0 ? data.services : [
        {
          id: 'srv-default-1',
          title: 'Koruyucu Aşılama & Muayene',
          description: 'Rutin aşılar, genel sağlık kontrolleri ve mikroçip uygulaması.',
          iconName: 'vaccine',
          durationMinutes: 20,
          category: 'routine'
        },
        {
          id: 'srv-default-2',
          title: 'Cerrahi Operasyonlar',
          description: 'Kısırlaştırma, yumuşak doku ve acil cerrahi müdahaleler.',
          iconName: 'scalpel',
          durationMinutes: 60,
          category: 'surgery'
        },
        {
          id: 'srv-default-3',
          title: 'Laboratuvar & Röntgen',
          description: 'Hızlı kan tahlilleri, dijital röntgen ve ultrasonik tetkikler.',
          iconName: 'microscope',
          durationMinutes: 30,
          category: 'laboratory'
        }
      ],
      doctors: data.doctors && data.doctors.length > 0 ? data.doctors : [
        {
          id: 'doc-default-1',
          name: 'Vet. Hekim',
          title: 'Kurucu Hekim',
          specialty: 'Genel Cerrahi & Dahiliye',
          bio: 'Deneyimli veteriner hekim kadromuzla yanınızdayız.',
          photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
          diplomaNo: 'VET-TR-001'
        }
      ],
      reviews: data.reviews || [
        {
          id: 'rev-def-1',
          author: 'Hasta Sahibi',
          petName: 'Pamuk',
          rating: 5,
          comment: 'Harika ilgi, temiz klinik ve güler yüzlü ekip.',
          date: 'Yeni'
        }
      ],
      socialLinks: data.socialLinks || {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.tenants.set(slug, newTenant);
    return newTenant;
  }

  public updateTenant(slug: string, data: Partial<ClinicTenant>): ClinicTenant {
    const existing = this.tenants.get(slug);
    if (!existing) {
      throw new Error(`Tenant "${slug}" not found.`);
    }

    const updated: ClinicTenant = {
      ...existing,
      ...data,
      theme: {
        ...existing.theme,
        ...(data.theme || {})
      },
      updatedAt: new Date().toISOString(),
    };

    this.tenants.set(slug, updated);
    return updated;
  }

  public deleteTenant(slug: string): boolean {
    return this.tenants.delete(slug);
  }

  public createAppointment(data: Omit<AppointmentRequest, 'id' | 'createdAt' | 'status'>): AppointmentRequest {
    const appointment: AppointmentRequest = {
      ...data,
      id: `apt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    this.appointments.unshift(appointment);
    return appointment;
  }

  public getAppointments(tenantSlug?: string): AppointmentRequest[] {
    if (tenantSlug) {
      return this.appointments.filter(a => a.tenantSlug === tenantSlug);
    }
    return this.appointments;
  }

  public updateAppointmentStatus(id: string, status: 'pending' | 'confirmed' | 'cancelled'): AppointmentRequest {
    const apt = this.appointments.find(a => a.id === id);
    if (!apt) {
      throw new Error(`Appointment "${id}" not found.`);
    }
    apt.status = status;
    return apt;
  }

  public getPassportById(id: string): PetPassport | undefined {
    return this.passports.get(id);
  }

  public getPassportsByTenant(slug: string): PetPassport[] {
    return Array.from(this.passports.values()).filter(p => p.tenantSlug === slug);
  }

  public createPassport(data: Omit<PetPassport, 'id' | 'issuedAt'>): PetPassport {
    const id = `pass-${data.petName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString().slice(-4)}`;
    const passport: PetPassport = {
      ...data,
      id,
      issuedAt: new Date().toISOString(),
    };
    this.passports.set(id, passport);
    return passport;
  }

  public getProductsByTenant(slug: string): ClinicProduct[] {
    return this.products.get(slug) || [];
  }

  public createProduct(data: Omit<ClinicProduct, 'id'>): ClinicProduct {
    const id = `prod-${Date.now().toString().slice(-6)}`;
    const product: ClinicProduct = {
      ...data,
      id,
    };
    const list = this.products.get(data.tenantSlug) || [];
    list.push(product);
    this.products.set(data.tenantSlug, list);
    return product;
  }

  public getLabResultById(id: string): LabTestResult | undefined {
    return this.labResults.get(id);
  }

  public getLabResultsByTenant(slug: string): LabTestResult[] {
    return Array.from(this.labResults.values()).filter(l => l.tenantSlug === slug);
  }

  public createLabResult(data: Omit<LabTestResult, 'id' | 'createdAt'>): LabTestResult {
    const id = `lab-${data.petName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString().slice(-4)}`;
    const labResult: LabTestResult = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
    };
    this.labResults.set(id, labResult);
    return labResult;
  }

  public getRefillRequests(tenantSlug?: string): PrescriptionRefillRequest[] {
    if (tenantSlug) {
      return this.refillRequests.filter(r => r.tenantSlug === tenantSlug);
    }
    return this.refillRequests;
  }

  public createRefillRequest(data: Omit<PrescriptionRefillRequest, 'id' | 'createdAt' | 'status'>): PrescriptionRefillRequest {
    const refill: PrescriptionRefillRequest = {
      ...data,
      id: `refill-${Date.now().toString().slice(-6)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.refillRequests.unshift(refill);
    return refill;
  }

  public updateRefillStatus(id: string, status: PrescriptionRefillRequest['status']): PrescriptionRefillRequest {
    const item = this.refillRequests.find(r => r.id === id);
    if (!item) {
      throw new Error(`Refill request "${id}" not found.`);
    }
    item.status = status;
    return item;
  }

  public getLostPetAlerts(tenantSlug?: string): LostPetAlert[] {
    if (tenantSlug) {
      return this.lostPetAlerts.filter(a => a.tenantSlug === tenantSlug);
    }
    return this.lostPetAlerts;
  }

  public createLostPetAlert(data: Omit<LostPetAlert, 'id' | 'reportedAt' | 'status'>): LostPetAlert {
    const alert: LostPetAlert = {
      ...data,
      id: `lost-${Date.now().toString().slice(-6)}`,
      status: 'active',
      reportedAt: new Date().toISOString(),
    };
    this.lostPetAlerts.unshift(alert);
    return alert;
  }

  public markLostPetReunited(id: string): LostPetAlert {
    const alert = this.lostPetAlerts.find(a => a.id === id);
    if (!alert) {
      throw new Error(`Lost pet alert "${id}" not found.`);
    }
    alert.status = 'reunited';
    return alert;
  }

  public getHospitalizedPatientById(id: string): HospitalizedPatient | undefined {
    return this.hospitalizedPatients.get(id);
  }

  public getHospitalizedPatientsByTenant(slug: string): HospitalizedPatient[] {
    return Array.from(this.hospitalizedPatients.values()).filter(p => p.tenantSlug === slug);
  }

  public createHospitalizedPatient(data: Omit<HospitalizedPatient, 'id'>): HospitalizedPatient {
    const id = `hosp-${data.petName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString().slice(-4)}`;
    const patient: HospitalizedPatient = {
      ...data,
      id,
    };
    this.hospitalizedPatients.set(id, patient);
    return patient;
  }

  public updateHospitalizedPatientStatus(id: string, status: HospitalizedPatientStatus): HospitalizedPatient {
    const patient = this.hospitalizedPatients.get(id);
    if (!patient) {
      throw new Error(`Hospitalized patient "${id}" not found.`);
    }
    patient.status = status;
    return patient;
  }

  public exportSnapshot() {
    return {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      tenants: Array.from(this.tenants.values()),
      appointments: [...this.appointments],
      passports: Array.from(this.passports.values()),
      products: Array.from(this.products.values()).flat(),
      labResults: Array.from(this.labResults.values()),
      refills: [...this.refillRequests],
      lostPets: [...this.lostPetAlerts],
      hospitalizedPatients: Array.from(this.hospitalizedPatients.values()),
    };
  }

  public loadSnapshot(snapshot: any) {
    if (snapshot && Array.isArray(snapshot.tenants)) {
      this.tenants = new Map(snapshot.tenants.map((t: any) => [t.slug, t]));
    }
    if (snapshot && Array.isArray(snapshot.appointments)) {
      this.appointments = [...snapshot.appointments];
    }
    if (snapshot && Array.isArray(snapshot.passports)) {
      this.passports = new Map(snapshot.passports.map((p: any) => [p.id, p]));
    }
    if (snapshot && Array.isArray(snapshot.products)) {
      this.products = new Map();
      snapshot.products.forEach((prod: any) => {
        const list = this.products.get(prod.tenantSlug) || [];
        list.push(prod);
        this.products.set(prod.tenantSlug, list);
      });
    }
    if (snapshot && Array.isArray(snapshot.refills)) {
      this.refillRequests = [...snapshot.refills];
    }
    if (snapshot && Array.isArray(snapshot.lostPets)) {
      this.lostPetAlerts = [...snapshot.lostPets];
    }
  }
}

// Global singleton instance
const globalStoreKey = Symbol.for('11hopem.vet-market.store');
const globalObject = globalThis as unknown as { [key: symbol]: TenantStore };

if (!globalObject[globalStoreKey]) {
  globalObject[globalStoreKey] = new TenantStore();
  try {
    createStoreBackup(globalObject[globalStoreKey].exportSnapshot());
  } catch (err: any) {
    // Non-blocking in serverless/read-only environments
  }
}

export const tenantStore = globalObject[globalStoreKey];

