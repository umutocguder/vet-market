/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { NextRequest, NextResponse } from 'next/server';
import { detectLocaleFromHeaders } from '@/lib/locale-detector';

export async function GET(request: NextRequest) {
  const country = request.headers.get('x-vercel-ip-country') || request.headers.get('cf-ipcountry') || 'TR';
  const city = request.headers.get('x-vercel-ip-city') || '';
  const region = request.headers.get('x-vercel-ip-country-region') || '';
  const detectedLocale = detectLocaleFromHeaders(request.headers);

  return NextResponse.json({
    success: true,
    country: country.toUpperCase(),
    city,
    region,
    detectedLocale,
    isTurkey: country.toUpperCase() === 'TR',
  });
}
