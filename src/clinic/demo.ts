// Created by 11Hopem
import { dayKey, now, shift } from '../core/util.ts';
import type { Data } from './kinds.ts';
import type { Clinic, Saved } from './store.ts';

/** A made-up clinic anyone can look at. Nothing here is stored or belongs to a real person. */
export const DEMO: Clinic = {
  id: 'demo', user_id: '', slug: 'demo', published: 1, created_at: 0,
  data: {
    name: 'Örnek Veteriner Kliniği', tagline: 'Dostunun sağlığını açıkça anlatan klinik',
    about: 'Bu sayfa 11Clinics ile hazırlanan bir klinik sitesinin nasıl göründüğünü gösterir. Klinik, hekimler, hastalar ve iletişim bilgileri uydurmadır.',
    license: 'ÖRNEK-000', city: 'Örnek İl', district: 'Örnek İlçe', address: 'Örnek Mahallesi, Deneme Sokak No: 1',
    phone: '900000000000', emergency: '900000000000', whatsapp: '', email: 'klinik@example.com', instagram: '',
    weekday: '09:00-19:00', saturday: '10:00-17:00', sunday: '', color: '#2b2147', tools: true, logo: '', cover: '',
  },
};

const day = (days: number) => shift(dayKey(now()), days);
const content = (): Record<string, Data[]> => ({
  services: [
    { name: 'Genel muayene', about: 'Baştan sona kontrol, tartı ve sorularınız için zaman.', minutes: 30 },
    { name: 'Aşı ve parazit uygulaması', about: 'Yaşına ve yaşam biçimine göre aşı planı. Yapılan her uygulama dijital karneye işlenir.', minutes: 20 },
    { name: 'Kısırlaştırma', about: 'Ameliyat öncesi kan tahlili ve ameliyat sonrası kontrol birlikte planlanır.', minutes: 90 },
    { name: 'Diş bakımı', about: 'Diş taşı temizliği ve ağız muayenesi.', minutes: 60 },
    { name: 'Kan tahlili ve görüntüleme', about: 'Sonuçlar gizli bir bağlantıyla telefonuna gelir.', minutes: 30 },
  ],
  doctors: [
    { name: 'Örnek Hekim A', role: 'Veteriner hekim', about: 'Gerçek sitede burada hekimin kısa tanıtımı yer alır.' },
    { name: 'Örnek Hekim B', role: 'Veteriner hekim', about: 'Her hekim için ad, unvan ve tanıtım yazılabilir.' },
  ],
  packages: [
    { name: 'Yavru ilk yıl', who: '0-12 aylık kedi ve köpekler', items: 'Aşı takvimi\nİç ve dış parazit uygulamaları\nMikroçip\nBeslenme görüşmesi' },
    { name: 'Yıllık kontrol', who: 'Yetişkin kedi ve köpekler', items: 'Genel muayene\nKan tahlili\nAşı tekrarları\nAğız ve diş kontrolü' },
  ],
  products: [
    { name: 'Yavru kedi maması, 2 kg', about: 'Hekiminin önerdiği miktarla.', price: 450 },
    { name: 'Taşıma çantası', about: 'Orta boy, yandan açılır.', price: 900 },
  ],
  questions: [
    { question: 'Randevusuz gelebilir miyim?', answer: 'Acil durumda gel, yolda bizi ara. Diğer muayeneler için randevu alırsan beklemezsin.' },
    { question: 'Tahlil sonucunu nasıl görürüm?', answer: 'Sonuç hazır olunca sana özel bir bağlantı göndeririz. Hesap açman gerekmez.' },
  ],
  passports: [{
    pet: 'Limon', species: 'cat', breed: 'Tekir', born: day(-1100), sex: 'spayed', chip: '', owner: '', phone: '', allergies: 'Tavuk proteinine hassas', note: 'Kilosu iyi. Altı ayda bir kontrol yeterli.',
    vaccines: [{ name: 'Karma aşı', date: day(-340), next: day(25) }, { name: 'Kuduz aşısı', date: day(-200), next: day(165) }, { name: 'Dış parazit', date: day(-40), next: day(-10) }],
  }],
  labs: [{
    pet: 'Limon', species: 'cat', test: 'Kan biyokimyası', date: day(-12), vet: 'Örnek Hekim A', owner: '', phone: '',
    results: [{ name: 'Kreatinin', value: 1.4, unit: 'mg/dL', low: 0.8, high: 2.4 }, { name: 'Glikoz', value: 168, unit: 'mg/dL', low: 74, high: 159 }, { name: 'ALT', value: 41, unit: 'U/L', low: 12, high: 130 }],
    summary: 'Glikoz biraz yüksek; kedilerde klinik stresiyle de olabilir. İki hafta sonra tekrar bakalım.',
  }],
  stays: [{
    pet: 'Zeytin', species: 'dog', breed: 'Melez', health: 'recovering', admitted: day(-1), leaving: day(1), vet: 'Örnek Hekim B', reason: 'Kısırlaştırma sonrası gözlem', visiting: 'Her gün 14:00-15:00', owner: '', phone: '',
    log: [{ at: `${day(-1)}T18:30`, temp: 38.2, pulse: 92, breath: 22, note: 'Anesteziden sorunsuz uyandı.' }, { at: `${day(0)}T08:15`, temp: 38.6, pulse: 88, breath: 20, note: 'Suyunu içti, kısa yürüyüş yaptı.' }],
  }],
});

export const demoRecords = (kind: string): Saved[] => (content()[kind] ?? []).map((data, i) => ({ id: `sample-${i}`, clinic_id: 'demo', kind, token: 'sample', state: '', data, created_at: 0, updated_at: now() }));
