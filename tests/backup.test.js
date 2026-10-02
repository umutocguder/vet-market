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
import fs from 'node:fs';
import { tenantStore } from '../src/lib/tenant-store.ts';
import { createStoreBackup, verifyStoreBackupIntegrity, restoreStoreFromBackup, LATEST_BACKUP_PATH, CHECKSUM_LOG_PATH } from '../src/lib/backup-service.ts';

test('Vet Market Store Automated Backup - creation, checksums, and integrity', () => {
  const snapshot = tenantStore.exportSnapshot();
  assert.ok(snapshot.tenants.length > 0, 'Tenants must exist in store');

  const meta = createStoreBackup(snapshot);
  assert.ok(meta.sha256, 'SHA256 must be computed');
  assert.ok(meta.tenantsCount > 0, 'Tenants count must be positive');
  assert.strictEqual(fs.existsSync(LATEST_BACKUP_PATH), true, 'Latest backup file must exist');
  assert.strictEqual(fs.existsSync(CHECKSUM_LOG_PATH), true, 'Checksum log must exist');

  const isValid = verifyStoreBackupIntegrity();
  assert.strictEqual(isValid, true, 'Backup integrity check must pass');
});

test('Vet Market Store Automated Backup - restoration from latest backup', () => {
  const restoredTenants = restoreStoreFromBackup(tenantStore);
  assert.ok(restoredTenants > 0, 'Restored tenants must be non-zero');
  assert.strictEqual(tenantStore.getAllTenants().length, restoredTenants);
});
