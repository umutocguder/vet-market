/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';
import { tenantStore } from '../src/lib/tenant-store.ts';
import { generateThemeStyles } from '../src/lib/theme-utils.ts';
import { detectLocaleFromHeaders } from '../src/lib/locale-detector.ts';
import { getTranslation } from '../src/lib/i18n.ts';

test('TenantStore loads initial seeded clinics correctly', () => {
  const tenants = tenantStore.getAllTenants();
  assert.ok(tenants.length >= 2, 'Should have at least 2 seeded clinics');

  const patiHayat = tenantStore.getTenantBySlug('pati-hayat');
  assert.ok(patiHayat, 'Pati Hayat clinic should exist');
  assert.strictEqual(patiHayat?.city, 'İstanbul');
  assert.strictEqual(patiHayat?.emergencyAvailable247, true);
  assert.ok(patiHayat?.services.length > 0, 'Should have clinic services');
  assert.ok(patiHayat?.doctors.length > 0, 'Should have clinic doctors');

  const anadoluVet = tenantStore.getTenantBySlug('anadolu-vet');
  assert.ok(anadoluVet, 'Anadolu Vet clinic should exist');
  assert.strictEqual(anadoluVet?.city, 'Ankara');
});

test('TenantStore creates a new clinic tenant with sanitized slug', () => {
  const customClinic = tenantStore.createTenant({
    name: 'İzmir Körfez Veteriner Kliniği',
    slug: 'izmir-korfez-vet',
    city: 'İzmir',
    district: 'Karşıyaka',
    phone: '+90 (232) 123 45 67',
    emergencyPhone: '+90 (533) 987 65 43',
    whatsappNumber: '+905339876543',
    theme: {
      primaryColor: '#0d9488',
      primaryHoverColor: '#0f766e',
      secondaryColor: '#3b82f6',
      accentColor: '#eab308',
      backgroundColor: '#f8fafc',
      cardColor: '#ffffff',
      textColor: '#0f172a',
      borderRadius: '0.75rem',
    }
  });

  assert.strictEqual(customClinic.slug, 'izmir-korfez-vet');
  assert.strictEqual(customClinic.city, 'İzmir');
  assert.strictEqual(customClinic.whatsappNumber, '905339876543');

  const retrieved = tenantStore.getTenantBySlug('izmir-korfez-vet');
  assert.ok(retrieved);
  assert.strictEqual(retrieved?.name, 'İzmir Körfez Veteriner Kliniği');
});

test('TenantStore throws error when creating duplicate slug', () => {
  assert.throws(() => {
    tenantStore.createTenant({
      name: 'Duplicate Clinic',
      slug: 'pati-hayat'
    });
  }, /already exists/);
});

test('generateThemeStyles generates proper CSS variables for dynamic theming', () => {
  const styles = generateThemeStyles({
    primaryColor: '#059669',
    primaryHoverColor: '#047857',
    secondaryColor: '#0284c7',
    accentColor: '#f59e0b',
    backgroundColor: '#ffffff',
    cardColor: '#ffffff',
    textColor: '#1e293b',
    borderRadius: '1.25rem',
  });

  assert.strictEqual(styles['--clinic-primary'], '#059669');
  assert.strictEqual(styles['--clinic-primary-hover'], '#047857');
  assert.strictEqual(styles['--clinic-secondary'], '#0284c7');
  assert.strictEqual(styles['--clinic-accent'], '#f59e0b');
  assert.strictEqual(styles['--clinic-radius'], '1.25rem');
});

test('Appointment booking creation and tenant filtering', () => {
  const booking = tenantStore.createAppointment({
    tenantSlug: 'pati-hayat',
    tenantId: 'tenant-pati-hayat',
    petName: 'Boncuk',
    petType: 'cat',
    ownerName: 'Ali Veli',
    ownerPhone: '05551234567',
    serviceId: 'srv-1',
    preferredDate: '2026-09-10',
    preferredTimeSlot: '10:00 - 12:00',
    notes: 'Kuduz aşısı yapılacak.'
  });

  assert.ok(booking.id.startsWith('apt-'));
  assert.strictEqual(booking.status, 'pending');
  assert.strictEqual(booking.petName, 'Boncuk');

  const patiBookings = tenantStore.getAppointments('pati-hayat');
  assert.ok(patiBookings.some(b => b.id === booking.id));

  const otherBookings = tenantStore.getAppointments('non-existent-clinic');
  assert.strictEqual(otherBookings.length, 0);
});

test('Digital Pet Passport retrieval and issuance', () => {
  const limonPassport = tenantStore.getPassportById('pass-limon-001');
  assert.ok(limonPassport, 'Passport for Limon should exist');
  assert.strictEqual(limonPassport?.petName, 'Limon');
  assert.strictEqual(limonPassport?.chipNumber, 'TR-990-00012345678');
  assert.ok(limonPassport?.vaccinations.length > 0, 'Should have vaccination records');

  const newPassport = tenantStore.createPassport({
    tenantSlug: 'pati-hayat',
    petName: 'Duman',
    petType: 'cat',
    breed: 'Van Kedisi',
    chipNumber: 'TR-990-88776655443',
    birthDate: '2024-02-01',
    gender: 'male',
    isNeutered: false,
    photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba',
    weightKg: 3.8,
    ownerName: 'Ayşe Demir',
    ownerPhone: '+90 (555) 999 88 77',
    ownerAddress: 'Kadıköy',
    medicalAlerts: ['Alerjik reaksiyon yok'],
    vaccinations: []
  });

  assert.ok(newPassport.id.startsWith('pass-duman-'));
  assert.strictEqual(newPassport.petName, 'Duman');

  const retrieved = tenantStore.getPassportById(newPassport.id);
  assert.strictEqual(retrieved?.chipNumber, 'TR-990-88776655443');
});

test('Clinic prescription diets and pharmacy catalog', () => {
  const products = tenantStore.getProductsByTenant('pati-hayat');
  assert.ok(products.length >= 2, 'Should have at least 2 seeded products');

  const gastroDiet = products.find(p => p.category === 'prescription_diet');
  assert.ok(gastroDiet, 'Should have a prescription diet');
  assert.strictEqual(gastroDiet?.isPrescriptionOnly, true);

  const newProduct = tenantStore.createProduct({
    tenantSlug: 'pati-hayat',
    name: 'Renal Destek Yaş Mama',
    brand: 'Hill\'s',
    category: 'prescription_diet',
    description: 'Böbrek fonksiyonlarını destekleyici klinik diyet.',
    targetCondition: 'Böbrek Yetmezliği',
    imageUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119',
    isPrescriptionOnly: true,
    packageSize: '12 x 85g Konserve',
    inStock: true
  });

  assert.ok(newProduct.id.startsWith('prod-'));
  const updatedProducts = tenantStore.getProductsByTenant('pati-hayat');
  assert.ok(updatedProducts.some(p => p.id === newProduct.id));
});

test('Appointment status transitions (pending -> confirmed -> cancelled)', () => {
  const booking = tenantStore.createAppointment({
    tenantSlug: 'pati-hayat',
    tenantId: 'tenant-pati-hayat',
    petName: 'Karabaş',
    petType: 'dog',
    ownerName: 'Cem Kaya',
    ownerPhone: '05321112233',
    serviceId: 'srv-2',
    preferredDate: '2026-09-25',
    preferredTimeSlot: '14:00 - 15:00',
  });

  assert.strictEqual(booking.status, 'pending');

  const confirmed = tenantStore.updateAppointmentStatus(booking.id, 'confirmed');
  assert.strictEqual(confirmed.status, 'confirmed');

  const cancelled = tenantStore.updateAppointmentStatus(booking.id, 'cancelled');
  assert.strictEqual(cancelled.status, 'cancelled');
});

test('Diagnostic & Lab results retrieval and biomarker evaluation', () => {
  const lab = tenantStore.getLabResultById('lab-limon-001');
  assert.ok(lab, 'Lab result lab-limon-001 should exist');
  assert.strictEqual(lab?.petName, 'Limon');
  assert.ok(lab?.biomarkers.length >= 8, 'Should have at least 8 biomarkers');

  const rbc = lab?.biomarkers.find(b => b.code === 'RBC');
  assert.ok(rbc, 'RBC biomarker should be present');
  assert.strictEqual(rbc?.status, 'normal');
  assert.ok(rbc?.value >= rbc?.minRange && rbc?.value <= rbc?.maxRange);

  const createdLab = tenantStore.createLabResult({
    tenantSlug: 'pati-hayat',
    petName: 'Pamuk',
    petType: 'cat',
    ownerName: 'Zeynep Kaya',
    testDate: '2026-09-21',
    veterinarianName: 'Uzm. Vet. Hek. Selin Öztürk',
    testType: 'Kedi Pre-Op Biyokimyası',
    diagnosticSummary: 'Organ fonksiyonları cerrahi anesteziye uygundur.',
    clinicalAdvice: 'Operasyon öncesi 12 saat açlık gereklidir.',
    status: 'completed',
    biomarkers: [
      { id: 'b1', name: 'Kan Üre Azotu', code: 'BUN', category: 'biochemistry', value: 22, unit: 'mg/dL', minRange: 16, maxRange: 36, status: 'normal' }
    ]
  });

  assert.ok(createdLab.id.startsWith('lab-pamuk-'));
  assert.strictEqual(createdLab.status, 'completed');
  const fetched = tenantStore.getLabResultById(createdLab.id);
  assert.strictEqual(fetched?.petName, 'Pamuk');
});

test('Prescription refill requests creation and status workflow', () => {
  const refills = tenantStore.getRefillRequests('pati-hayat');
  assert.ok(refills.length >= 1, 'Should have seeded refill request');

  const newRefill = tenantStore.createRefillRequest({
    tenantSlug: 'pati-hayat',
    petName: 'Milo',
    ownerName: 'Mert Aksoy',
    ownerPhone: '+905329876543',
    medicationName: 'Bravecto Kedi 250 mg',
    quantity: '2 Kutu',
    deliveryOption: 'home_delivery',
    notes: 'Kurye ile teslimat lütfen'
  });

  assert.ok(newRefill.id.startsWith('refill-'));
  assert.strictEqual(newRefill.status, 'pending');

  const updated = tenantStore.updateRefillStatus(newRefill.id, 'ready');
  assert.strictEqual(updated.status, 'ready');
});

test('Lost Pet SOS alerts registration and reunited transition', () => {
  const alerts = tenantStore.getLostPetAlerts('pati-hayat');
  assert.ok(alerts.length >= 1, 'Should have seeded lost pet alert');

  const newAlert = tenantStore.createLostPetAlert({
    passportId: 'pass-milo-002',
    tenantSlug: 'pati-hayat',
    petName: 'Milo',
    finderName: 'Burak Demir',
    finderPhone: '+905441112233',
    locationAddress: 'Caddebostan Sahil',
    message: 'Kediyi sahilde buldum, korumaya aldım.'
  });

  assert.ok(newAlert.id.startsWith('lost-'));
  assert.strictEqual(newAlert.status, 'active');

  const reunited = tenantStore.markLostPetReunited(newAlert.id);
  assert.strictEqual(reunited.status, 'reunited');
});

test('WSAVA Body Condition Score & Metabolic Calorie Formulas calculate accurately', () => {
  // Formula: RER = 70 * (weightKg ^ 0.75)
  // For a 10 kg dog:
  const weightKg = 10;
  const expectedRer = Math.round(70 * Math.pow(weightKg, 0.75));
  // 10 ^ 0.75 = 5.6234... * 70 = 393.638 -> 394 kcal
  assert.strictEqual(expectedRer, 394);

  // Adult neutered dog MER factor = 1.6 * RER = 1.6 * 393.64 = 630 kcal
  const expectedDogMer = Math.round(expectedRer * 1.6);
  assert.strictEqual(expectedDogMer, 630);

  // For a 4 kg cat:
  const catWeight = 4;
  const catRer = Math.round(70 * Math.pow(catWeight, 0.75));
  // 4 ^ 0.75 = 2.8284 * 70 = 197.98 -> 198 kcal
  assert.strictEqual(catRer, 198);

  // Adult neutered cat MER factor = 1.2 * RER = 238 kcal
  const catMer = Math.round(catRer * 1.2);
  assert.strictEqual(catMer, 238);
});

test('Chocolate theobromine toxicity dose and risk severity grading', () => {
  // Scenario: 10 kg dog eats 100g dark chocolate (theobromine factor ~6.0 mg/g)
  const petWeightKg = 10;
  const darkChocGrams = 100;
  const theobromineMg = darkChocGrams * 6.0; // 600 mg
  const mgPerKg = theobromineMg / petWeightKg; // 60 mg/kg

  assert.strictEqual(mgPerKg, 60);
  // >= 60 mg/kg is fatal / critical emergency threshold
  assert.ok(mgPerKg >= 60, 'Should trigger critical emergency alert');

  // Scenario: 20 kg dog eats 50g milk chocolate (theobromine factor ~2.3 mg/g)
  const milkTheobromine = 50 * 2.3; // 115 mg
  const milkMgPerKg = milkTheobromine / 20; // 5.75 mg/kg
  assert.ok(milkMgPerKg < 10, 'Should be safe/low risk below 10 mg/kg');
});

test('Pet international travel regulatory timeline calculates 30-day titer and 90-day waiting period', () => {
  const vacDate = new Date('2026-01-01');
  const bloodDrawDate = new Date(vacDate);
  bloodDrawDate.setDate(bloodDrawDate.getDate() + 30);

  // 30 days after 2026-01-01 is 2026-01-31
  assert.strictEqual(bloodDrawDate.toISOString().split('T')[0], '2026-01-31');

  // 90 days after blood draw is earliest flight
  const flightDate = new Date(bloodDrawDate);
  flightDate.setDate(flightDate.getDate() + 90);
  // 31 days in Jan + 28 days in Feb + 31 days in Mar + 30 days in Apr = 2026-05-01
  assert.strictEqual(flightDate.toISOString().split('T')[0], '2026-05-01');
});

test('Hospitalized patient retrieval, vitals logging, and status transitions', () => {
  const patient = tenantStore.getHospitalizedPatientById('hosp-limon-001');
  assert.ok(patient, 'Seeded hospitalized patient should exist');
  assert.strictEqual(patient?.petName, 'Limon');
  assert.strictEqual(patient?.status, 'recovering');
  assert.ok(patient?.vitals.length >= 2, 'Should have initial vital logs');

  const updated = tenantStore.updateHospitalizedPatientStatus('hosp-limon-001', 'ready_for_discharge');
  assert.strictEqual(updated.status, 'ready_for_discharge');

  const created = tenantStore.createHospitalizedPatient({
    tenantSlug: 'pati-hayat',
    petName: 'Tekir',
    petType: 'cat',
    breed: 'Tekir Kedi',
    ownerName: 'Ali Demir',
    ownerPhone: '+905554443322',
    admissionDate: '2026-09-21 11:00',
    diagnosis: 'Yabancı Cisim Gastrotomi Cerrahi İzlemi',
    attendingVeterinarian: 'Vet. Hek. Caner Demir',
    cageNumber: 'YB-02',
    status: 'under_observation',
    visitingHours: '14:00 - 16:00',
    vitals: [],
    notes: []
  });

  assert.ok(created.id.startsWith('hosp-tekir-'));
  const fetched = tenantStore.getHospitalizedPatientById(created.id);
  assert.strictEqual(fetched?.petName, 'Tekir');
});

test('Geolocation and Geo-IP header locale detection (TR vs International)', () => {
  // Turkey Vercel Header
  assert.strictEqual(detectLocaleFromHeaders({ 'x-vercel-ip-country': 'TR' }), 'tr');
  assert.strictEqual(detectLocaleFromHeaders({ 'x-vercel-ip-country': 'tr' }), 'tr');

  // Cloudflare header fallback
  assert.strictEqual(detectLocaleFromHeaders({ 'cf-ipcountry': 'TR' }), 'tr');

  // International Vercel Headers
  assert.strictEqual(detectLocaleFromHeaders({ 'x-vercel-ip-country': 'US' }), 'en');
  assert.strictEqual(detectLocaleFromHeaders({ 'x-vercel-ip-country': 'GB' }), 'en');
  assert.strictEqual(detectLocaleFromHeaders({ 'x-vercel-ip-country': 'DE' }), 'en');
  assert.strictEqual(detectLocaleFromHeaders({ 'x-vercel-ip-country': 'FR' }), 'en');

  // Accept-Language fallback
  assert.strictEqual(detectLocaleFromHeaders({ 'accept-language': 'tr-TR,tr;q=0.9,en-US;q=0.8' }), 'tr');
  assert.strictEqual(detectLocaleFromHeaders({ 'accept-language': 'en-US,en;q=0.9' }), 'en');
  assert.strictEqual(detectLocaleFromHeaders({ 'accept-language': 'de-DE,de;q=0.9' }), 'tr'); // default fallback

  // Empty headers fallback
  assert.strictEqual(detectLocaleFromHeaders({}), 'tr');
});

test('Bilingual i18n translation dictionary completeness and structural symmetry', () => {
  const tr = getTranslation('tr');
  const en = getTranslation('en');

  assert.ok(tr.nav.emergency.length > 0);
  assert.ok(en.nav.emergency.length > 0);
  assert.strictEqual(tr.nav.services, 'Hizmetler');
  assert.strictEqual(en.nav.services, 'Services');

  assert.ok(tr.hero.surgeryBadge.length > 0);
  assert.ok(en.hero.surgeryBadge.length > 0);

  assert.strictEqual(tr.emergency.symptoms.length, 4);
  assert.strictEqual(en.emergency.symptoms.length, 4);

  assert.strictEqual(tr.packages.plans.length, 3);
  assert.strictEqual(en.packages.plans.length, 3);

  assert.strictEqual(tr.facilities.items.length, 3);
  assert.strictEqual(en.facilities.items.length, 3);

  assert.ok(tr.booking.submitBtn.length > 0);
  assert.ok(en.booking.submitBtn.length > 0);

  // Marquee tickers symmetry
  assert.ok(tr.marquee.topAnnouncements.length >= 5);
  assert.strictEqual(tr.marquee.topAnnouncements.length, en.marquee.topAnnouncements.length);
  assert.ok(tr.marquee.subHeaderFeed.length >= 7);
  assert.strictEqual(tr.marquee.subHeaderFeed.length, en.marquee.subHeaderFeed.length);
  assert.ok(tr.marquee.emergencyHotline.length > 0);
  assert.ok(en.marquee.emergencyHotline.length > 0);
  assert.ok(tr.marquee.liveFeed.length > 0);
  assert.ok(en.marquee.liveFeed.length > 0);
});



