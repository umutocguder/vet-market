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

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  const tenantSlug = url.searchParams.get('tenantSlug');

  if (id) {
    const passport = tenantStore.getPassportById(id);
    if (!passport) {
      return NextResponse.json({ error: 'Passport not found.' }, { status: 404 });
    }
    return NextResponse.json({ passport });
  }

  if (tenantSlug) {
    const passports = tenantStore.getPassportsByTenant(tenantSlug);
    return NextResponse.json({ passports });
  }

  return NextResponse.json({ error: 'Specify id or tenantSlug query parameter.' }, { status: 400 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.petName || !body.chipNumber || !body.ownerName || !body.tenantSlug) {
      return NextResponse.json(
        { error: 'Missing required fields: petName, chipNumber, ownerName, tenantSlug.' },
        { status: 400 }
      );
    }

    const passport = tenantStore.createPassport({
      tenantSlug: body.tenantSlug,
      petName: body.petName,
      petType: body.petType || 'cat',
      breed: body.breed || 'Karma / Melez',
      chipNumber: body.chipNumber,
      birthDate: body.birthDate || new Date().toISOString().split('T')[0],
      gender: body.gender || 'male',
      isNeutered: Boolean(body.isNeutered),
      photoUrl: body.photoUrl || 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
      bloodType: body.bloodType,
      weightKg: Number(body.weightKg) || 4.0,
      ownerName: body.ownerName,
      ownerPhone: body.ownerPhone,
      ownerAddress: body.ownerAddress || '',
      medicalAlerts: body.medicalAlerts || [],
      vaccinations: body.vaccinations || [],
    });

    return NextResponse.json({ success: true, passport }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}
