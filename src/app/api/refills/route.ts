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

    const refills = tenantStore.getRefillRequests(tenantSlug || undefined);
    return NextResponse.json({ refills });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.tenantSlug || !body.petName || !body.medicationName || !body.ownerPhone) {
      return NextResponse.json(
        { error: 'tenantSlug, petName, medicationName, and ownerPhone are required.' },
        { status: 400 }
      );
    }

    const created = tenantStore.createRefillRequest(body);
    return NextResponse.json({ refill: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create refill request' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'id and status are required.' }, { status: 400 });
    }

    const updated = tenantStore.updateRefillStatus(id, status);
    return NextResponse.json({ refill: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update status' }, { status: 400 });
  }
}
