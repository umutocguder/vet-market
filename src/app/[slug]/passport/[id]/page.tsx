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
import { PetPassportView } from '@/components/showcase/PetPassportView';
import Link from 'next/link';

interface PassportPageProps {
  params: Promise<{ slug: string; id: string }>;
}

export async function generateMetadata({ params }: PassportPageProps): Promise<Metadata> {
  const { slug, id } = await params;
  const passport = tenantStore.getPassportById(id);
  const clinic = tenantStore.getTenantBySlug(slug);

  if (!passport || !clinic) {
    return {
      title: 'Dijital Pasaport Bulunamadı — VetClinic Studio',
    };
  }

  return {
    title: `${passport.petName} — Dijital Sağlık Pasaportu | ${clinic.name}`,
    description: `${passport.petName} isimli ${passport.breed} ırkı dostumuzun doğrulanmış aşı ve mikroçip pasaport kaydı.`,
  };
}

export default async function PassportPage({ params }: PassportPageProps) {
  const { slug, id } = await params;
  const passport = tenantStore.getPassportById(id);
  const clinic = tenantStore.getTenantBySlug(slug);

  if (!passport || !clinic) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-white text-center">
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-3xl border border-slate-700 space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto text-2xl font-black">
            !
          </div>
          <h2 className="text-xl font-black">Pasaport Kaydı Bulunamadı</h2>
          <p className="text-xs text-slate-400">
            Aradığınız dijital hasta kaydı silinmiş veya geçersiz bir QR kod okutulmuş olabilir.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-block py-2.5 px-6 rounded-xl font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
            >
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const reqHeaders = await headers();
  const initialLocale = detectLocaleFromHeaders(reqHeaders);

  return <PetPassportView passport={passport} clinic={clinic} lang={initialLocale} />;
}
