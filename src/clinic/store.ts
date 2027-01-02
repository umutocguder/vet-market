// Created by 11Hopem
import { all, insert, one, run } from '../core/db.ts';
import type { Env } from '../core/types.ts';
import { DAY, dayKey, now, phone, Problem, randomId, slugify, text, type Form } from '../core/util.ts';
import { KINDS, type Data } from './kinds.ts';

type Bindings = Env['Bindings'];
export interface ClinicData {
  name: string; tagline: string; about: string; license: string; city: string; district: string; address: string;
  phone: string; emergency: string; whatsapp: string; email: string; instagram: string;
  weekday: string; saturday: string; sunday: string; color: string; tools: boolean; logo: string; cover: string;
}
export interface Clinic { id: string; user_id: string; slug: string; published: number; data: ClinicData; created_at: number }
export interface Saved { id: string; clinic_id: string; kind: string; token: string; state: string; data: Data; created_at: number; updated_at: number }

/** Every colour keeps at least 4.5:1 against white. */
export const COLORS: [string, string][] = [['#2b2147', 'Gece moru'], ['#0f766e', 'Çam yeşili'], ['#1d4ed8', 'Mavi'], ['#4338ca', 'Çivit'], ['#86198f', 'Erik'], ['#b91c1c', 'Kırmızı'], ['#92400e', 'Tarçın'], ['#334155', 'Antrasit']];
export const DAYS: ['weekday' | 'saturday' | 'sunday', string][] = [['weekday', 'Hafta içi'], ['saturday', 'Cumartesi'], ['sunday', 'Pazar']];
const RESERVED = new Set(['app', 'account', 'login', 'logout', 'signup', 'reset', 'demo', 'privacy', 'terms', 'data-protection', 'robots', 'sitemap', 'favicon', 'fonts', 'js', 'api', 'admin', 'www', 'help', 'support', 'blog', 'about', 'pricing', 'clinics', '11clinics', '11hopem']);

type Raw<T> = Omit<T, 'data'> & { data: string };
const open = <T extends { data: unknown }>(row: Raw<T> | null) => (row ? { ...row, data: JSON.parse(row.data) } as unknown as T : null);

export const mine = async (env: Bindings, userId: string) => open<Clinic>(await one(env.DB, 'SELECT * FROM clinics WHERE user_id = ?', userId));
export const bySlug = async (env: Bindings, slug: string) => open<Clinic>(await one(env.DB, 'SELECT * FROM clinics WHERE slug = ?', slug));

export function readClinic(form: Form, old?: ClinicData): { slug: string; data: ClinicData } {
  const name = text(form, 'name', 'Klinik adı', 80);
  const slug = String(form.slug ?? '').trim() || slugify(name);
  if (!/^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(slug)) throw new Problem('Site adresi 3 ile 40 karakter arasında olmalı; küçük harf, rakam ve tire kullanabilirsin.');
  if (RESERVED.has(slug)) throw new Problem('Bu site adresi kullanılamıyor, başka bir ad seç.');
  const hours = (key: string, label: string) => {
    const from = String(form[`${key}.from`] ?? '').trim();
    const to = String(form[`${key}.to`] ?? '').trim();
    if (!from && !to) return '';
    const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
    if (!clock.test(from) || !clock.test(to) || from >= to) throw new Problem(`${label} çalışma saati doğru değil.`);
    return `${from}-${to}`;
  };
  const optionalPhone = (key: string, label: string) => (String(form[key] ?? '').trim() ? phone(form, key, label) : '');
  const email = text(form, 'email', 'E-posta', 120, false);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Problem('E-posta adresi geçerli görünmüyor.');
  const instagram = text(form, 'instagram', 'Instagram', 60, false).replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/\/.*$/, '');
  if (instagram && !/^[\w.]{1,30}$/.test(instagram)) throw new Problem('Instagram kullanıcı adı geçerli görünmüyor.');
  const color = String(form.color ?? '');
  if (!COLORS.some(([hex]) => hex === color)) throw new Problem('Seçim geçersiz.');
  return {
    slug,
    data: {
      name, tagline: text(form, 'tagline', 'Kısa tanıtım', 120, false), about: text(form, 'about', 'Hakkında', 1200, false), license: text(form, 'license', 'Çalışma izni numarası', 60, false),
      city: text(form, 'city', 'İl', 40), district: text(form, 'district', 'İlçe', 40), address: text(form, 'address', 'Adres', 240),
      phone: phone(form, 'phone', 'Telefon'), emergency: optionalPhone('emergency', 'Acil telefonu'), whatsapp: optionalPhone('whatsapp', 'WhatsApp numarası'), email, instagram,
      weekday: hours('weekday', 'Hafta içi'), saturday: hours('saturday', 'Cumartesi'), sunday: hours('sunday', 'Pazar'),
      color, tools: Boolean(form.tools), logo: old?.logo ?? '', cover: old?.cover ?? '',
    },
  };
}

export async function saveClinic(env: Bindings, userId: string, form: Form) {
  const old = await mine(env, userId);
  const { slug, data } = readClinic(form, old?.data);
  if (old?.published && !data.license) throw new Problem('Yayındaki sitede çalışma izni numarası boş bırakılamaz.');
  const holder = await one<{ user_id: string }>(env.DB, 'SELECT user_id FROM clinics WHERE slug = ?', slug);
  if (holder && holder.user_id !== userId) throw new Problem('Bu site adresi başka bir kliniğin. Başka bir ad seç.');
  if (old) await run(env.DB, 'UPDATE clinics SET slug = ?, data = ? WHERE id = ?', slug, JSON.stringify(data), old.id);
  else await run(env.DB, 'INSERT INTO clinics (id, user_id, slug, data, created_at) VALUES (?, ?, ?, ?, ?)', randomId(), userId, slug, JSON.stringify(data), now());
}

export async function list(env: Bindings, clinicId: string, kind: string, query = '', limit = 100): Promise<Saved[]> {
  const order = KINDS[kind].group === 'site' ? 'ASC' : 'DESC';
  const like = `%${query.replace(/[\\%_]/g, '\\$&')}%`;
  const rows = await all<Raw<Saved>>(env.DB, `SELECT * FROM records WHERE clinic_id = ? AND kind = ? AND (? = '' OR data LIKE ? ESCAPE '\\') ORDER BY created_at ${order}, rowid ${order} LIMIT ?`, clinicId, kind, query, like, limit);
  return rows.map((row) => open<Saved>(row)!);
}
export async function requests(env: Bindings, clinicId: string, closed: boolean): Promise<Saved[]> {
  const rows = await all<Raw<Saved>>(env.DB, `SELECT * FROM records WHERE clinic_id = ? AND kind IN ('appointments', 'refills', 'finds') AND state IN (${closed ? "'refused', 'done'" : "'new', 'confirmed'"}) ORDER BY updated_at ${closed ? 'DESC' : 'ASC'} LIMIT 300`, clinicId);
  return rows.map((row) => open<Saved>(row)!);
}
/** The one place that ties a record to its clinic. */
export const get = async (env: Bindings, clinicId: string, kind: string, id: string) => open<Saved>(await one(env.DB, 'SELECT * FROM records WHERE clinic_id = ? AND kind = ? AND id = ?', clinicId, kind, id));
export const byToken = async (env: Bindings, clinicId: string, kind: string, token: string) => open<Saved>(await one(env.DB, 'SELECT * FROM records WHERE clinic_id = ? AND kind = ? AND token = ?', clinicId, kind, token));

export async function add(env: Bindings, clinicId: string, kind: string, data: Data, state = '') {
  const id = randomId();
  const { max, group, title } = KINDS[kind];
  await insert(env.DB, 'records', { id, clinic_id: clinicId, kind, token: randomId(32), state, data: JSON.stringify(data), created_at: now(), updated_at: now() },
    { by: ['clinic_id', 'kind'], max, message: group === 'request' ? 'Klinik şu an buradan talep alamıyor. Lütfen telefonla ara.' : `${title}: en fazla ${max} kayıt olabilir.` });
  return id;
}

const prefix = (clinicId: string) => `clinics/${clinicId}/`;
export const mediaKey = (clinicId: string, file: string) => prefix(clinicId) + file;
const IMAGE_LIMIT = 3 * 1024 * 1024;
const kindOfImage = (bytes: Uint8Array) => {
  const head = [...bytes.slice(0, 12)].map((byte) => String.fromCharCode(byte)).join('');
  return head.startsWith('\xff\xd8\xff') ? 'jpg' : head.startsWith('\x89PNG') ? 'png' : head.startsWith('RIFF') && head.endsWith('WEBP') ? 'webp' : null;
};
export const IMAGE_TYPES: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

export async function saveImage(env: Bindings, clinic: Clinic, which: 'logo' | 'cover', file: unknown) {
  let name = '';
  if (file !== null) {
    if (!(file instanceof File) || !file.size) throw new Problem('Bir görsel seç.');
    if (file.size > IMAGE_LIMIT) throw new Problem('Görsel en fazla 3 MB olabilir.', 413);
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = kindOfImage(bytes);
    if (!type) throw new Problem('Yalnız JPG, PNG ya da WebP görsel yüklenebilir.');
    name = `${which}-${randomId()}.${type}`;
    await env.FILES.put(mediaKey(clinic.id, name), bytes);
  }
  await run(env.DB, `UPDATE clinics SET data = json_set(data, '$.${which}', ?) WHERE id = ?`, name, clinic.id);
  if (clinic.data[which]) await env.FILES.delete(mediaKey(clinic.id, clinic.data[which]));
}

/** Deletes what an account owns outside the database. */
export async function forget(env: Bindings, userId: string) {
  const clinic = await mine(env, userId);
  if (!clinic) return;
  for (;;) {
    const { objects } = await env.FILES.list({ prefix: prefix(clinic.id) });
    if (!objects.length) return;
    await env.FILES.delete(objects.map((object) => object.key));
  }
}

const REQUEST_DAYS = 365;
export const tidy = (env: Bindings) => env.DB.batch([
  env.DB.prepare('DELETE FROM limits WHERE resets_at < ?').bind(now()),
  env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now()),
  env.DB.prepare('DELETE FROM audit WHERE at < ?').bind(now() - 90 * DAY),
  env.DB.prepare("DELETE FROM records WHERE kind IN ('appointments', 'refills', 'finds') AND created_at < ?").bind(now() - REQUEST_DAYS * DAY),
]);

export const hoursOn = (data: ClinicData, day: string) => {
  const weekday = new Date(day).getUTCDay();
  return data[weekday === 0 ? 'sunday' : weekday === 6 ? 'saturday' : 'weekday'];
};
export const within = (hours: string, time: string) => { const [from, to] = hours.split('-'); return !!to && time >= from && time < to; };
/** Turkey keeps UTC+3 all year. */
export const clock = (at: number) => new Date((at + 3 * 3600) * 1000).toISOString().slice(11, 16);
export const openNow = (data: ClinicData, at = now()) => within(hoursOn(data, dayKey(at)), clock(at));
