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
  const tenantSlug = url.searchParams.get('tenantSlug') || 'pati-hayat';
  const products = tenantStore.getProductsByTenant(tenantSlug);
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.name || !body.tenantSlug || !body.brand) {
      return NextResponse.json(
        { error: 'Missing required fields: name, tenantSlug, brand.' },
        { status: 400 }
      );
    }

    const product = tenantStore.createProduct({
      tenantSlug: body.tenantSlug,
      name: body.name,
      brand: body.brand,
      category: body.category || 'prescription_diet',
      description: body.description || '',
      targetCondition: body.targetCondition || 'Genel Sağlık & Bakım',
      imageUrl: body.imageUrl || 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=400',
      isPrescriptionOnly: Boolean(body.isPrescriptionOnly),
      packageSize: body.packageSize || '1 Kg',
      inStock: body.inStock ?? true,
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}
