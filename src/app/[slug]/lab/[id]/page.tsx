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
import { LabResultView } from '@/components/showcase/LabResultView';

interface LabResultPageProps {
  params: Promise<{
    slug: string;
    id: string;
  }>;
}

export default async function LabResultPage({ params }: LabResultPageProps) {
  const { slug, id } = await params;

  const tenant = tenantStore.getTenantBySlug(slug);
  if (!tenant) {
    notFound();
  }

  const result = tenantStore.getLabResultById(id);
  if (!result || result.tenantSlug !== slug) {
    notFound();
  }

  const reqHeaders = await headers();
  const initialLocale = detectLocaleFromHeaders(reqHeaders);

  return <LabResultView result={result} tenant={tenant} lang={initialLocale} />;
}
