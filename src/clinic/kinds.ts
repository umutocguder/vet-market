// Created by 11Hopem
import { day, number, phone, Problem, text, type Form } from '../core/util.ts';

export interface Column { name: string; label: string; type?: 'text' | 'area' | 'number' | 'date' | 'moment' | 'phone' | 'select'; max?: number; min?: number; required?: boolean; hint?: string; options?: [string, string][] }
export interface Field extends Omit<Column, 'type'> { type?: Column['type'] | 'rows'; columns?: Column[] }
export type Row = Record<string, string | number | null>;
export type Data = Record<string, string | number | null | Row[]>;

export type Group = 'patient' | 'site' | 'request';
export interface Kind {
  title: string;
  one: string;
  group: Group;
  max: number;
  intro: string;
  fields: Field[];
  /** The lines a list shows for a record. */
  name: (data: Data) => string;
  line: (data: Data) => string;
  /** Path segment of the page behind the secret link. */
  page?: string;
}

export const SPECIES: [string, string][] = [['cat', 'Kedi'], ['dog', 'Köpek'], ['bird', 'Kuş'], ['rabbit', 'Tavşan'], ['other', 'Diğer']];
export const SEXES: [string, string][] = [['', 'Belirtilmedi'], ['female', 'Dişi'], ['male', 'Erkek'], ['spayed', 'Dişi, kısır'], ['neutered', 'Erkek, kısır']];
export const HEALTH: [string, string][] = [['observed', 'Gözlem altında'], ['stable', 'Durumu stabil'], ['recovering', 'İyileşiyor'], ['ready', 'Taburcu olmaya hazır'], ['home', 'Taburcu edildi']];
export const label = (options: [string, string][], key: unknown) => options.find(([value]) => value === key)?.[1] ?? '';

const pet: Field = { name: 'pet', label: 'Hastanın adı', max: 40, required: true };
const species: Field = { name: 'species', label: 'Tür', type: 'select', options: SPECIES };
const breed: Field = { name: 'breed', label: 'Irk', max: 60 };
const vet: Field = { name: 'vet', label: 'Hekim', max: 80 };
const owner: Field = { name: 'owner', label: 'Hasta sahibinin adı', max: 80, hint: 'Yalnız sen görürsün, bağlantıdaki sayfada çıkmaz.' };
const ownerPhone: Field = { name: 'phone', label: 'Hasta sahibinin telefonu', type: 'phone', hint: 'Yalnız sen görürsün.' };
const contact: Field[] = [{ ...owner, label: 'Adın soyadın', required: true, hint: undefined }, { ...ownerPhone, label: 'Telefonun', required: true, hint: undefined }];

const s = (value: unknown) => String(value ?? '');
const parts = (...values: unknown[]) => values.map(s).filter(Boolean).join(', ');

export const KINDS: Record<string, Kind> = {
  appointments: {
    title: 'Randevu talepleri', one: 'Randevu talebi', group: 'request', max: 5000, intro: '',
    fields: [pet, species, { name: 'service', label: 'Neden geliyorsun?', max: 100, required: true }, { name: 'date', label: 'Gün', type: 'date', required: true }, { name: 'time', label: 'Saat', max: 5, required: true }, ...contact, { name: 'note', label: 'Not', type: 'area', max: 500 }],
    name: (d) => s(d.pet), line: (d) => parts(d.service),
  },
  refills: {
    title: 'Reçete talepleri', one: 'Reçete talebi', group: 'request', max: 5000, intro: '',
    fields: [pet, species, { name: 'medicine', label: 'Hangi ilaç ya da mama?', max: 120, required: true }, ...contact, { name: 'note', label: 'Not', type: 'area', max: 500 }],
    name: (d) => s(d.pet), line: (d) => parts(d.medicine),
  },
  finds: {
    title: 'Bulunan hayvanlar', one: 'Bulundu bildirimi', group: 'request', max: 5000, intro: '',
    fields: [{ name: 'place', label: 'Nerede buldun?', max: 200, required: true }, ...contact, { name: 'note', label: 'Hayvanın durumu', type: 'area', max: 500 }],
    name: (d) => s(d.pet), line: (d) => parts(d.place),
  },
  passports: {
    title: 'Sağlık karneleri', one: 'Karne', group: 'patient', max: 3000, page: 'passport',
    intro: 'Her hastanın gizli bir bağlantısı ve karekodu olur. Hasta sahibi aşılarını oradan izler.',
    fields: [pet, species, breed, { name: 'born', label: 'Doğum tarihi', type: 'date' }, { name: 'sex', label: 'Cinsiyet', type: 'select', options: SEXES }, { name: 'chip', label: 'Mikroçip numarası', max: 23, hint: 'Yalnız sen görürsün.' },
      owner, ownerPhone,
      { name: 'allergies', label: 'Alerji ve sürekli hastalık', type: 'area', max: 400, hint: 'Karnede görünür.' },
      { name: 'note', label: 'Hekim notu', type: 'area', max: 800, hint: 'Karnede görünür.' },
      { name: 'vaccines', label: 'Aşı ve parazit uygulamaları', type: 'rows', max: 40, columns: [{ name: 'name', label: 'Uygulama', max: 80, required: true }, { name: 'date', label: 'Yapıldığı gün', type: 'date', required: true }, { name: 'next', label: 'Sıradaki', type: 'date' }] }],
    name: (d) => s(d.pet), line: (d) => parts(label(SPECIES, d.species), d.breed, d.owner),
  },
  labs: {
    title: 'Tahliller', one: 'Tahlil', group: 'patient', max: 3000, page: 'lab',
    intro: 'Sonuçları gir, hasta sahibine gizli bağlantıyı gönder.',
    fields: [pet, species, { name: 'test', label: 'Tahlil', max: 100, required: true }, { name: 'date', label: 'Tarih', type: 'date', required: true }, vet, owner, ownerPhone,
      { name: 'results', label: 'Sonuçlar', type: 'rows', max: 60, columns: [{ name: 'name', label: 'Değer', max: 60, required: true }, { name: 'value', label: 'Sonuç', type: 'number', min: 0, max: 1e6, required: true }, { name: 'unit', label: 'Birim', max: 20 }, { name: 'low', label: 'En az', type: 'number', min: 0, max: 1e6 }, { name: 'high', label: 'En çok', type: 'number', min: 0, max: 1e6 }] },
      { name: 'summary', label: 'Hekim değerlendirmesi', type: 'area', max: 1500 }],
    name: (d) => s(d.pet), line: (d) => parts(d.test, d.owner),
  },
  stays: {
    title: 'Yatan hastalar', one: 'Yatan hasta', group: 'patient', max: 1000, page: 'stay',
    intro: 'Hasta sahibi, dostunun durumunu aramadan izler.',
    fields: [pet, species, breed, { name: 'health', label: 'Durum', type: 'select', options: HEALTH }, { name: 'admitted', label: 'Yatış günü', type: 'date', required: true }, { name: 'leaving', label: 'Beklenen taburcu günü', type: 'date' }, vet, { name: 'reason', label: 'Yatış nedeni', max: 200 }, { name: 'visiting', label: 'Ziyaret saatleri', max: 100 }, owner, ownerPhone,
      { name: 'log', label: 'Takip notları', type: 'rows', max: 60, columns: [{ name: 'at', label: 'Zaman', type: 'moment', required: true }, { name: 'temp', label: 'Ateş (°C)', type: 'number', min: 20, max: 45 }, { name: 'pulse', label: 'Nabız', type: 'number', min: 10, max: 600 }, { name: 'breath', label: 'Solunum', type: 'number', min: 1, max: 300 }, { name: 'note', label: 'Not', max: 300 }] }],
    name: (d) => s(d.pet), line: (d) => parts(label(HEALTH, d.health), d.owner),
  },
  services: {
    title: 'Hizmetler', one: 'Hizmet', group: 'site', max: 40, intro: 'Sitende ve randevu formunda görünür.',
    fields: [{ name: 'name', label: 'Hizmet', max: 80, required: true }, { name: 'about', label: 'Açıklama', type: 'area', max: 400 }, { name: 'minutes', label: 'Yaklaşık süre (dakika)', type: 'number', min: 5, max: 600 }],
    name: (d) => s(d.name), line: (d) => (d.minutes ? `${d.minutes} dakika` : ''),
  },
  doctors: {
    title: 'Hekimler', one: 'Hekim', group: 'site', max: 30, intro: 'Ekibindeki kişilerden, adlarını yayımlamak için onay al.',
    fields: [{ name: 'name', label: 'Ad soyad', max: 80, required: true }, { name: 'role', label: 'Unvan', max: 80 }, { name: 'about', label: 'Kısa tanıtım', type: 'area', max: 500 }],
    name: (d) => s(d.name), line: (d) => s(d.role),
  },
  packages: {
    title: 'Sağlık paketleri', one: 'Paket', group: 'site', max: 12, intro: 'Düzenli kontrol ve aşı planları.',
    fields: [{ name: 'name', label: 'Paket adı', max: 80, required: true }, { name: 'who', label: 'Kimin için', max: 100 }, { name: 'items', label: 'İçindekiler', type: 'area', max: 800, required: true, hint: 'Her satıra bir madde.' }],
    name: (d) => s(d.name), line: (d) => s(d.who),
  },
  products: {
    title: 'Ürünler', one: 'Ürün', group: 'site', max: 60, intro: 'Klinikte bulunan mama, bakım ürünü ve aksesuarlar. Satış klinikte olur. Buraya ilaç ekleme.',
    fields: [{ name: 'name', label: 'Ürün', max: 100, required: true }, { name: 'about', label: 'Açıklama', type: 'area', max: 300 }, { name: 'price', label: 'Fiyat (TL)', type: 'number', min: 0, max: 1e6 }],
    name: (d) => s(d.name), line: (d) => s(d.about),
  },
  questions: {
    title: 'Sık sorulanlar', one: 'Soru', group: 'site', max: 30, intro: 'Telefonda en çok sorulan soruları burada yanıtla.',
    fields: [{ name: 'question', label: 'Soru', max: 160, required: true }, { name: 'answer', label: 'Yanıt', type: 'area', max: 1000, required: true }],
    name: (d) => s(d.question), line: () => '',
  },
};
export const kindsOf = (group: Group) => Object.entries(KINDS).filter(([, kind]) => kind.group === group);

export const STATES: Record<string, [string, string]> = { new: ['warn', 'Yeni'], confirmed: ['good', 'Onaylandı'], refused: ['bad', 'Reddedildi'], done: ['', 'Tamamlandı'] };

/** Rows a form shows: what is stored plus a few empty ones. */
export const rowsShown = (field: Field, stored: number) => Math.min(field.max ?? 20, stored + 3);

function read(form: Form, key: string, column: Column, name: string): string | number | null {
  const { type = 'text', required = false } = column;
  const given = String(form[key] ?? '').trim();
  if (type === 'select') {
    if (!column.options!.some(([value]) => value === given)) throw new Problem(`${name}: seçim geçersiz.`);
    return given;
  }
  if (!given) {
    if (required) throw new Problem(`${name} boş bırakılamaz.`);
    return type === 'number' ? null : '';
  }
  if (type === 'number') return number(form, key, name, column.min ?? 0, column.max ?? 1e9);
  if (type === 'date') return day(form, key, name);
  if (type === 'phone') return phone(form, key, name);
  if (type === 'moment') {
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(given) || Number.isNaN(Date.parse(`${given}Z`))) throw new Problem(`${name} doğru değil.`);
    return given;
  }
  return text(form, key, name, column.max ?? 200);
}

/** Reads one record from a posted form. Fields the schema does not know are dropped. */
export function parse(fields: Field[], form: Form): Data {
  const data: Data = {};
  for (const field of fields) {
    if (field.type !== 'rows') {
      data[field.name] = read(form, field.name, field as Column, field.label);
      continue;
    }
    const rows: Row[] = [];
    for (let i = 0; i < (field.max ?? 20); i++) {
      const key = (column: Column) => `${field.name}.${i}.${column.name}`;
      if (field.columns!.every((column) => !String(form[key(column)] ?? '').trim())) continue;
      rows.push(Object.fromEntries(field.columns!.map((column) => [column.name, read(form, key(column), column, `${field.label}, ${i + 1}. satır, ${column.label}`)])));
    }
    data[field.name] = rows;
  }
  return data;
}
