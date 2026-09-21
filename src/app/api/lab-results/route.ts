/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { NextResponse } from 'next/server';
import { tenantStore } from '@/lib/tenant-store';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const tenantSlug = searchParams.get('tenantSlug');
    const id = searchParams.get('id');

    if (id) {
      const result = tenantStore.getLabResultById(id);
      if (!result) {
        return NextResponse.json({ error: 'Lab result not found' }, { status: 404 });
      }
      return NextResponse.json({ result });
    }

    if (tenantSlug) {
      const results = tenantStore.getLabResultsByTenant(tenantSlug);
      return NextResponse.json({ results });
    }

    // Default return sample
    const results = tenantStore.getLabResultsByTenant('pati-hayat');
    return NextResponse.json({ results });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.tenantSlug || !body.petName || !body.biomarkers) {
      return NextResponse.json(
        { error: 'tenantSlug, petName, and biomarkers are required.' },
        { status: 400 }
      );
    }

    const created = tenantStore.createLabResult(body);
    return NextResponse.json({ result: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create lab result' }, { status: 400 });
  }
}
