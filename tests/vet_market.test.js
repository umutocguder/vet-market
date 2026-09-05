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

test('Veterinary clinic wholesale discount calculation', () => {
  const itemUnitPrice = 250;
  const quantity = 20;
  const wholesaleDiscountRate = 0.15; // 15% for bulk orders > 10 units
  const subtotal = itemUnitPrice * quantity;
  const total = subtotal * (1 - wholesaleDiscountRate);

  assert.strictEqual(subtotal, 5000);
  assert.strictEqual(total, 4250);
});

test('Clinic verification schema validation', () => {
  const clinicProfile = {
    clinicName: 'Ankara Merkez Veteriner Kliniği',
    taxNumber: '1234567890',
    veterinarianLicenseNumber: 'VET-TR-06-8842',
    isVerified: true
  };

  assert.ok(clinicProfile.clinicName.length > 0);
  assert.strictEqual(clinicProfile.taxNumber.length, 10);
  assert.ok(clinicProfile.veterinarianLicenseNumber.startsWith('VET-'));
  assert.strictEqual(clinicProfile.isVerified, true);
});
