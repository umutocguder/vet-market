/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { NextRequest, NextResponse } from 'next/server';
import { tenantStore } from '@/lib/tenant-store';

export async function GET() {
  const tenants = tenantStore.getAllTenants();
  return NextResponse.json({ tenants });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.name || !body.slug) {
      return NextResponse.json(
        { error: 'Clinic name and slug are required.' },
        { status: 400 }
      );
    }

    const tenant = tenantStore.createTenant(body);
    return NextResponse.json({ success: true, tenant }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create tenant.' }, { status: 400 });
  }
}
