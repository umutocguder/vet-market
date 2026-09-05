/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { ClinicTenant, AppointmentRequest } from './types.ts';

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

class TenantStore {
  private tenants: Map<string, ClinicTenant> = new Map();
  private appointments: AppointmentRequest[] = [];

  constructor() {
    INITIAL_TENANTS.forEach(tenant => {
      this.tenants.set(tenant.slug, tenant);
    });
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
}

// Global singleton instance
const globalStoreKey = Symbol.for('11hopem.vet-market.store');
const globalObject = globalThis as unknown as { [key: symbol]: TenantStore };

if (!globalObject[globalStoreKey]) {
  globalObject[globalStoreKey] = new TenantStore();
}

export const tenantStore = globalObject[globalStoreKey];
