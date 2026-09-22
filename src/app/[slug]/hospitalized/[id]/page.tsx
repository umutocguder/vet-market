/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import { tenantStore } from '@/lib/tenant-store';
import { detectLocaleFromHeaders } from '@/lib/locale-detector';
import { HospitalizedPatientView } from '@/components/showcase/HospitalizedPatientView';

interface HospitalizedPatientPageProps {
  params: Promise<{
    slug: string;
    id: string;
  }>;
}

export default async function HospitalizedPatientPage({ params }: HospitalizedPatientPageProps) {
  const { slug, id } = await params;

  const tenant = tenantStore.getTenantBySlug(slug);
  if (!tenant) {
    notFound();
  }

  const patient = tenantStore.getHospitalizedPatientById(id);
  if (!patient || patient.tenantSlug !== slug) {
    notFound();
  }

  const reqHeaders = await headers();
  const initialLocale = detectLocaleFromHeaders(reqHeaders);

  return <HospitalizedPatientView patient={patient} tenant={tenant} lang={initialLocale} />;
}
