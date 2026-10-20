/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { tenantStore } from '../src/lib/tenant-store.ts';
import { createStoreBackup, verifyStoreBackupIntegrity } from '../src/lib/backup-service.ts';

try {
  const snapshot = tenantStore.exportSnapshot();
  const meta = createStoreBackup(snapshot);
  const isValid = verifyStoreBackupIntegrity();
  console.log(`[11 Vet Market Store Backup Success] File: ${meta.backupFile}, Clinics: ${meta.tenantsCount}, Size: ${meta.fileSize} bytes, Verified: ${isValid}`);
} catch (err) {
  console.error('[11 Vet Market Store Backup Error]:', err.message);
  process.exit(1);
}
