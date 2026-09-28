/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();

test('Favicon and SEO assets existence in vet-market', () => {
  const publicDir = path.join(ROOT_DIR, 'public');

  assert.strictEqual(fs.existsSync(path.join(publicDir, 'favicon.ico')), true, 'favicon.ico must exist');
  assert.strictEqual(fs.existsSync(path.join(publicDir, 'favicon.svg')), true, 'favicon.svg must exist');
  assert.strictEqual(fs.existsSync(path.join(publicDir, 'og-image.png')), true, 'og-image.png must exist');
  assert.strictEqual(fs.existsSync(path.join(publicDir, 'robots.txt')), true, 'robots.txt must exist');
  assert.strictEqual(fs.existsSync(path.join(publicDir, 'sitemap.xml')), true, 'sitemap.xml must exist');
});

test('src/app/layout.tsx SEO metadata and favicon tags verification', () => {
  const layoutPath = path.join(ROOT_DIR, 'src/app/layout.tsx');
  const code = fs.readFileSync(layoutPath, 'utf8');

  assert.strictEqual(code.includes('/favicon.svg'), true, 'favicon.svg must be referenced');
  assert.strictEqual(code.includes('/favicon.ico'), true, 'favicon.ico must be referenced');
  assert.strictEqual(code.includes('canonical'), true, 'canonical URL must be configured');
  assert.strictEqual(code.includes('openGraph'), true, 'openGraph must be configured');
  assert.strictEqual(code.includes('twitter'), true, 'twitter card must be configured');
  assert.strictEqual(code.includes('application/ld+json'), true, 'JSON-LD structured data must exist');
});
