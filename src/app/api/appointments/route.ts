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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.petName || !body.ownerName || !body.ownerPhone || !body.tenantSlug) {
      return NextResponse.json(
        { error: 'Missing required appointment fields (petName, ownerName, ownerPhone, tenantSlug).' },
        { status: 400 }
      );
    }

    const appointment = tenantStore.createAppointment({
      tenantSlug: body.tenantSlug,
      tenantId: body.tenantId || `tenant-${body.tenantSlug}`,
      petName: body.petName,
      petType: body.petType || 'cat',
      ownerName: body.ownerName,
      ownerPhone: body.ownerPhone,
      serviceId: body.serviceId || 'srv-default',
      doctorId: body.doctorId,
      preferredDate: body.preferredDate || new Date().toISOString().split('T')[0],
      preferredTimeSlot: body.preferredTimeSlot || '14:00 - 15:00',
      notes: body.notes,
    });

    return NextResponse.json({ success: true, appointment }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const tenantSlug = url.searchParams.get('tenantSlug') || undefined;
  const appointments = tenantStore.getAppointments(tenantSlug);
  return NextResponse.json({ appointments });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.id || !body.status) {
      return NextResponse.json({ error: 'Missing appointment id or status.' }, { status: 400 });
    }

    const updated = tenantStore.updateAppointmentStatus(body.id, body.status);
    return NextResponse.json({ success: true, appointment: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}
