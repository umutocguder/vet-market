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

