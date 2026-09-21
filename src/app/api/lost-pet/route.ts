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

    const alerts = tenantStore.getLostPetAlerts(tenantSlug || undefined);
    return NextResponse.json({ alerts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.passportId || !body.finderName || !body.finderPhone) {
      return NextResponse.json(
        { error: 'passportId, finderName, and finderPhone are required.' },
        { status: 400 }
      );
    }

    const alert = tenantStore.createLostPetAlert(body);
    return NextResponse.json({ alert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create lost pet alert' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: 'id is required.' }, { status: 400 });
    }

    const updated = tenantStore.markLostPetReunited(id);
    return NextResponse.json({ alert: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update alert' }, { status: 400 });
  }
}
