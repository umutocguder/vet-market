/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const BACKUP_DIR = path.join(process.cwd(), 'data', 'backups');
export const LATEST_BACKUP_PATH = path.join(BACKUP_DIR, 'vet_latest_backup.json');
export const CHECKSUM_LOG_PATH = path.join(BACKUP_DIR, 'vet_checksums.json');

export interface BackupMetadata {
  timestamp: string;
  tenantsCount: number;
  appointmentsCount: number;
  productsCount: number;
  sha256: string;
  fileSize: number;
  backupFile: string;
  latestBackupFile: string;
}

export function createStoreBackup(snapshot: any): BackupMetadata {
  if (!snapshot || typeof snapshot !== 'object') {
    throw new Error('Invalid snapshot data provided for backup');
  }

  const rawData = JSON.stringify(snapshot, null, 2);

  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }

  const sha256 = crypto.createHash('sha256').update(rawData).digest('hex');
  const dateStr = new Date().toISOString().replace(/[:.]/g, '-');
  const timestampedPath = path.join(BACKUP_DIR, `vet_backup_${dateStr}.json`);

  fs.writeFileSync(timestampedPath, rawData, 'utf-8');
  fs.writeFileSync(LATEST_BACKUP_PATH, rawData, 'utf-8');

  const metadata: BackupMetadata = {
    timestamp: new Date().toISOString(),
    tenantsCount: Array.isArray(snapshot.tenants) ? snapshot.tenants.length : 0,
    appointmentsCount: Array.isArray(snapshot.appointments) ? snapshot.appointments.length : 0,
    productsCount: Array.isArray(snapshot.products) ? snapshot.products.length : 0,
    sha256,
    fileSize: Buffer.byteLength(rawData, 'utf-8'),
    backupFile: path.basename(timestampedPath),
    latestBackupFile: path.basename(LATEST_BACKUP_PATH)
  };

  let checksumLog: BackupMetadata[] = [];
  if (fs.existsSync(CHECKSUM_LOG_PATH)) {
    try {
      checksumLog = JSON.parse(fs.readFileSync(CHECKSUM_LOG_PATH, 'utf-8'));
      if (!Array.isArray(checksumLog)) checksumLog = [];
    } catch {
      checksumLog = [];
    }
  }

  checksumLog.unshift(metadata);
  if (checksumLog.length > 30) checksumLog = checksumLog.slice(0, 30);
  fs.writeFileSync(CHECKSUM_LOG_PATH, JSON.stringify(checksumLog, null, 2), 'utf-8');

  return metadata;
}

export function verifyStoreBackupIntegrity(): boolean {
  if (!fs.existsSync(LATEST_BACKUP_PATH)) return false;

  try {
    const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.tenants) && parsed.tenants.length > 0;
  } catch {
    return false;
  }
}

export function restoreStoreFromBackup(store: any): number {
  if (!fs.existsSync(LATEST_BACKUP_PATH)) {
    throw new Error('Latest backup file does not exist');
  }

  const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
  const parsed = JSON.parse(raw);

  if (!Array.isArray(parsed.tenants) || parsed.tenants.length === 0) {
    throw new Error('Corrupted or empty backup file');
  }

  if (typeof store.loadSnapshot === 'function') {
    store.loadSnapshot(parsed);
  }

  return parsed.tenants.length;
}
