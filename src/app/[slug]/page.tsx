/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { tenantStore } from '@/lib/tenant-store';
import { detectLocaleFromHeaders } from '@/lib/locale-detector';
import { ClinicShowcase } from '@/components/showcase/ClinicShowcase';
import Link from 'next/link';
import { PlusCircle, Home } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const clinic = tenantStore.getTenantBySlug(slug);

  if (!clinic) {
    return {
      title: 'Klinik Bulunamadı — VetClinic Studio',
    };
  }

  return {
    title: `${clinic.name} — ${clinic.district}, ${clinic.city}`,
    description: clinic.description,
    openGraph: {
      title: `${clinic.name} | ${clinic.tagline}`,
      description: clinic.description,
      type: 'website',
    },
  };
}

export default async function TenantPage({ params }: PageProps) {
  const { slug } = await params;
  const clinic = tenantStore.getTenantBySlug(slug);

  if (!clinic) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-slate-200 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto text-2xl font-black">
            404
          </div>
          <h2 className="text-2xl font-black text-slate-900">Klinik Bulunamadı</h2>
          <p className="text-sm text-slate-600">
            &ldquo;<strong>{slug}</strong>&rdquo; adresine bağlı bir veteriner kliniği henüz yayına alınmamış veya adresi yanlış girilmiş olabilir.
          </p>
          <div className="pt-2 flex flex-col gap-3">
            <Link
              href={`/admin?prefillSlug=${encodeURIComponent(slug)}`}
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-md"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Bu Kliniği 2 Dakikada Oluştur</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition text-sm"
            >
              <Home className="w-4 h-4" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const reqHeaders = await headers();
  const initialLocale = detectLocaleFromHeaders(reqHeaders);

  return <ClinicShowcase clinic={clinic} initialLocale={initialLocale} />;
}
