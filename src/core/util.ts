// Created by 11Hopem
const encoder = new TextEncoder();
const hex = (buffer: ArrayBuffer | Uint8Array) => [...new Uint8Array(buffer as ArrayBuffer)].map((b) => b.toString(16).padStart(2, '0')).join('');

export const now = () => Math.floor(Date.now() / 1000);
export const DAY = 86400;

const ALPHABET = '23456789abcdefghjkmnpqrstuvwxyz';
export function randomId(length = 12): string {
  let id = '';
  while (id.length < length) {
    for (const byte of crypto.getRandomValues(new Uint8Array(length * 2))) {
      if (byte < ALPHABET.length * 8 && id.length < length) id += ALPHABET[byte % ALPHABET.length];
    }
  }
  return id;
}

export const sha256 = async (text: string) => hex(await crypto.subtle.digest('SHA-256', encoder.encode(text)));

export async function sign(secret: string, text: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, encoder.encode(text)));
}

export function same(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i % (b.length || 1));
  return diff === 0;
}

// Workers refuse PBKDF2 above 100000 iterations.
const ITERATIONS = 100000;
async function derive(password: string, salt: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: ITERATIONS }, key, 256));
}
export async function hashPassword(password: string) {
  const salt = randomId(24);
  return `${salt}$${await derive(password, salt)}`;
}
export async function checkPassword(password: string, stored: string) {
  const [salt, digest] = stored.split('$');
  return same(await derive(password, salt), digest ?? '');
}

type Status = 400 | 401 | 403 | 404 | 413 | 429;
/** Problem the visitor can fix. The message is shown as is. */
export class Problem extends Error {
  readonly status: Status;
  constructor(message: string, status: Status = 400) {
    super(message);
    this.status = status;
  }
}

export type Form = Record<string, unknown>;
export function text(form: Form, key: string, label: string, max: number, required = true): string {
  const value = String(form[key] ?? '').replace(/\r\n/g, '\n').trim();
  if (required && !value) throw new Problem(`${label} boş bırakılamaz.`);
  if (value.length > max) throw new Problem(`${label} en fazla ${max} karakter olabilir.`);
  return value;
}
/** Turkish numbers: 48.000 is forty-eight thousand, 0.2 and 0,2 are both a fifth. */
export function decimal(raw: string): number {
  const value = raw.trim().replace(/[₺%\s]/g, '');
  return Number(value.includes(',') || /^-?[1-9]\d{0,2}(\.\d{3})+$/.test(value) ? value.replace(/\./g, '').replace(',', '.') : value);
}
export function number(form: Form, key: string, label: string, min: number, max: number): number {
  const raw = String(form[key] ?? '');
  const value = decimal(raw);
  if (!raw.trim() || !Number.isFinite(value) || value < min || value > max) throw new Problem(`${label} ${plain(min, 3)} ile ${plain(max, 3)} arasında bir sayı olmalı.`);
  return value;
}
export function choice<T extends string>(form: Form, key: string, options: readonly T[]): T {
  const value = String(form[key] ?? '') as T;
  if (!options.includes(value)) throw new Problem('Seçim geçersiz.');
  return value;
}
/** Turkish numbers are kept as 905xxxxxxxxx, short service numbers such as 444 0 000 as typed. */
export function phone(form: Form, key: string, label: string): string {
  const digits = text(form, key, label, 30).replace(/[\s().+-]/g, '').replace(/^00/, '');
  const full = /^0\d{10}$/.test(digits) ? `9${digits}` : /^[2-58]\d{9}$/.test(digits) ? `90${digits}` : digits;
  if (!/^(\d{7}|\d{11,15})$/.test(full)) throw new Problem(`${label} geçerli görünmüyor. Örnek: 0312 000 00 00`);
  return full;
}
export const showPhone = (value: string) => (/^90\d{10}$/.test(value) ? value.replace(/^90(\d{3})(\d{3})(\d\d)(\d\d)$/, '0$1 $2 $3 $4') : value.length > 7 ? `+${value}` : value.replace(/^(\d{3})(\d)(\d{3})$/, '$1 $2 $3'));
export const callLink = (value: string) => (value.length > 7 ? `tel:+${value}` : `tel:${value}`);

const LETTERS: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
export const slugify = (value: string) => value.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, (l) => LETTERS[l]).normalize('NFKD').replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/^-+|-+$/g, '');

export const money = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value);
export const plain = (value: number, digits = 1) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: digits }).format(value);
export const date = (seconds: number) => new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeZone: 'Europe/Istanbul' }).format(seconds * 1000);
export const dateTime = (seconds: number) => new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Istanbul' }).format(seconds * 1000);
export const dayKey = (seconds: number) => new Date((seconds + 3 * 3600) * 1000).toISOString().slice(0, 10);
/** Reads a day from a date field, as 2026-12-26. */
export function day(form: Form, key: string, label: string): string {
  const value = text(form, key, label, 10);
  if (!/^\d{4}-\d\d-\d\d$/.test(value) || Number.isNaN(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) throw new Problem(`${label} doğru değil.`);
  return value;
}
export const shift = (value: string, days: number) => new Date(Date.parse(value) + days * DAY * 1000).toISOString().slice(0, 10);
export const showDay = (value: string) => date(Date.parse(value) / 1000);

export function log(event: string, detail: Record<string, unknown> = {}) {
  console.log(JSON.stringify({ event, appId: '11clinics', timestamp: new Date().toISOString(), ...detail }));
}
