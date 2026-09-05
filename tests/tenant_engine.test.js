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
