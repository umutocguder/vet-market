/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { SupportedLocale } from './types';

export const LOCALE_STORAGE_KEY = 'vet_market_lang';
export const LOCALE_COOKIE_NAME = 'vet_lang';

export interface LocaleDetectionResult {
  locale: SupportedLocale;
  source: 'param' | 'storage' | 'geo-header' | 'browser' | 'timezone' | 'default';
  country?: string;
  isAutoDetected: boolean;
}

/**
 * Detects the appropriate locale from HTTP request headers.
 * Uses Vercel Geo-IP header (x-vercel-ip-country), Cloudflare (cf-ipcountry),
 * and Accept-Language header.
 */
export function detectLocaleFromHeaders(
  headers: { [key: string]: string | undefined } | Headers
): SupportedLocale {
  let country: string | undefined;
  let acceptLanguage: string | undefined;

  if (typeof (headers as Headers).get === 'function') {
    const h = headers as Headers;
    country = h.get('x-vercel-ip-country') || h.get('cf-ipcountry') || undefined;
    acceptLanguage = h.get('accept-language') || undefined;
  } else {
    const record = headers as { [key: string]: string | undefined };
    country = record['x-vercel-ip-country'] || record['cf-ipcountry'];
    acceptLanguage = record['accept-language'];
  }

  // 1. If Geo-IP country header is present:
  if (country) {
    const upperCountry = country.trim().toUpperCase();
    if (upperCountry === 'TR') {
      return 'tr';
    }
    // Any visitor from outside Turkey defaults to English
    return 'en';
  }

  // 2. Accept-Language fallback:
  if (acceptLanguage) {
    const lowerLang = acceptLanguage.toLowerCase();
    const primary = lowerLang.split(',')[0]?.trim() || '';
    if (primary.startsWith('tr')) {
      return 'tr';
    }
    if (primary.startsWith('en')) {
      return 'en';
    }
    // If Turkish is in the language list with higher preference:
    if (lowerLang.includes('tr')) {
      return 'tr';
    }
  }

  // Default fallback
  return 'tr';
}

/**
 * Client-side locale detection with multi-tier priority:
 * 1. URL query param (?lang=tr or ?lang=en)
 * 2. User's saved preference in localStorage / cookies
 * 3. Client browser navigator.language (tr -> tr, everything else -> en)
 * 4. Client timezone (Europe/Istanbul -> tr)
 * 5. Injected server fallback
 */
export function detectClientLocale(fallback: SupportedLocale = 'tr'): LocaleDetectionResult {
  if (typeof window === 'undefined') {
    return {
      locale: fallback,
      source: 'default',
      isAutoDetected: false,
    };
  }

  // 1. URL Query Param (?lang=en or ?lang=tr)
  try {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang')?.toLowerCase();
    if (langParam === 'tr' || langParam === 'en') {
      return {
        locale: langParam,
        source: 'param',
        isAutoDetected: false,
      };
    }
  } catch {
    // Ignore URL parsing errors
  }

  // 2. LocalStorage Preference
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as SupportedLocale | null;
    if (stored === 'tr' || stored === 'en') {
      return {
        locale: stored,
        source: 'storage',
        isAutoDetected: false,
      };
    }
  } catch {
    // Ignore localStorage errors
  }

  // 3. Browser Language
  try {
    const browserLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    if (browserLang.startsWith('tr')) {
      return {
        locale: 'tr',
        source: 'browser',
        isAutoDetected: true,
      };
    }
    if (browserLang.length > 0) {
      // Any non-Turkish browser defaults to English
      return {
        locale: 'en',
        source: 'browser',
        isAutoDetected: true,
      };
    }
  } catch {
    // Ignore navigator errors
  }

  // 4. Timezone Detection
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && (tz.includes('Istanbul') || tz.includes('Turkey'))) {
      return {
        locale: 'tr',
        source: 'timezone',
        isAutoDetected: true,
      };
    }
  } catch {
    // Ignore timezone errors
  }

  return {
    locale: fallback,
    source: 'default',
    isAutoDetected: true,
  };
}

/**
 * Persists the user's manual language choice in localStorage and document.cookie.
 */
export function saveLocalePreference(locale: SupportedLocale): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }

  try {
    document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }
}
