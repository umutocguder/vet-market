// Created by 11Hopem
import type { Context, Hono } from 'hono';
import type { Child, FC } from 'hono/jsx';
import { ip } from '../core/auth.tsx';
import { allow, checkHuman } from '../core/db.ts';
import { Document, Field, GuestFoot, Human, ORIGIN } from '../core/layout.tsx';
import type { Env } from '../core/types.ts';
import { callLink, date, dateTime, dayKey, money, now, plain, Problem, shift, showDay, showPhone } from '../core/util.ts';
import { DEMO, demoRecords } from './demo.ts';
import { HEALTH, KINDS, label, parse, SEXES, SPECIES, type Data, type Row } from './kinds.ts';
import { add, bySlug, byToken, clock, DAYS, hoursOn, IMAGE_TYPES, list, mediaKey, openNow, within, type Clinic } from './store.ts';
import { Guide } from './tools.tsx';

const GENERAL = 'Genel muayene';
const BOOKING_DAYS = 90;

/** An unpublished site answers its owner only, everyone else gets the same 404 as for a missing one. */
async function load(c: Context<Env>): Promise<Clinic> {
  const slug = c.req.param('slug')!;
  if (slug === DEMO.slug) return DEMO;
  const clinic = await bySlug(c.env, slug);
  const owner = !!clinic && c.get('user')?.id === clinic.user_id;
  if (!clinic || (!clinic.published && !owner)) throw new Problem('Bu adreste bir klinik sitesi yok.', 404);
  if (!clinic.published) c.header('cache-control', 'no-store');
  return clinic;
}
const content = (c: Context<Env>, clinic: Clinic, kind: string) => (clinic === DEMO ? demoRecords(kind) : list(c.env, clinic.id, kind));

/** The link itself is the key, so it is long, never indexed and never cached. */
async function shared(c: Context<Env>, kind: string) {
  c.header('cache-control', 'no-store');
  c.header('referrer-policy', 'no-referrer');
  const clinic = await load(c);
  const saved = clinic === DEMO ? demoRecords(kind)[0] : await byToken(c.env, clinic.id, kind, c.req.param('token')!);
  if (!saved || saved.token !== c.req.param('token')) throw new Problem('Bu bağlantı geçerli değil ya da kapatılmış.', 404);
  return { clinic, saved };
}

const Call: FC<{ clinic: Clinic; value: string; class?: string; children?: Child }> = ({ clinic, value, children, ...rest }) => (
  clinic === DEMO ? <span {...rest}>{children ?? showPhone(value)}</span> : <a href={callLink(value)} {...rest}>{children ?? showPhone(value)}</a>
);

interface FrameProps { clinic: Clinic; title: string; description?: string; path?: string; hidden?: boolean; scripts?: string[]; structured?: object; children?: Child }
const Frame: FC<FrameProps> = ({ clinic, title, children, path, hidden, ...rest }) => {
  const { data, slug } = clinic;
  const home = `/${slug}`;
  const offline = !clinic.published || clinic === DEMO;
  return (
    <Document title={title} body="guest clinic" color={data.color} site={data.name} image={data.cover ? `${home}/media/${data.cover}` : undefined} path={path} hidden={hidden || offline} {...rest}>
      {offline && <p class="ribbon">{clinic === DEMO ? <>Bu bir örnektir, klinik ve kayıtlar uydurmadır. <a href="/signup">Kendi kliniğini aç</a></> : <>Önizleme: siteyi şimdilik yalnız sen görüyorsun. <a href="/app/clinic">Yayına al</a></>}</p>}
      <header class="clinic-head"><div class="wrap">
        <a class="clinic-name" href={home}>{data.logo ? <img src={`${home}/media/${data.logo}`} alt="" width="44" height="44" /> : <i aria-hidden="true">{data.name.trim()[0]}</i>}<span>{data.name}</span></a>
        <nav aria-label="Klinik"><a href={`${home}#services`}>Hizmetler</a>{data.tools && <a href={`${home}/guide`}>Rehber</a>}<a href={`${home}#contact`}>İletişim</a><a class="btn small accent" href={`${home}/appointment`}>Randevu iste</a></nav>
      </div></header>
      <main id="main">{children}</main>
      <section class="clinic-foot" id="contact"><div class="wrap">
        <div><h2>{data.name}</h2><p>{data.address}<br />{data.district}, {data.city}</p>{clinic !== DEMO && <p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${data.name} ${data.address} ${data.district} ${data.city}`)}`} rel="noopener">Haritada aç</a></p>}</div>
        <div><h2>Ulaş</h2><ul>
          <li>Telefon: <Call clinic={clinic} value={data.phone} /></li>
          {data.emergency && <li>Acil: <Call clinic={clinic} value={data.emergency} /></li>}
          {data.whatsapp && <li><a href={`https://wa.me/${data.whatsapp}`} rel="noopener">WhatsApp'tan yaz</a></li>}
          {data.email && <li>{clinic === DEMO ? data.email : <a href={`mailto:${data.email}`}>{data.email}</a>}</li>}
          {data.instagram && <li><a href={`https://www.instagram.com/${data.instagram}/`} rel="noopener">Instagram: {data.instagram}</a></li>}
        </ul></div>
        <div><h2>Çalışma saatleri</h2><dl class="hours-list">{DAYS.map(([key, name]) => <div><dt>{name}</dt><dd>{data[key] ? data[key].replace('-', ' - ') : 'Kapalı'}</dd></div>)}</dl></div>
      </div><p class="wrap license">{data.license && `Çalışma izni: ${data.license}. `}Sayfadaki bilgileri klinik yazar.</p></section>
      <GuestFoot privacy={`${home}/privacy`} />
    </Document>
  );
};

const lines = (value: unknown) => String(value ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
const Notice: FC<{ clinic: Clinic }> = ({ clinic }) => <p class="hint">Yazdıkların, talebini yanıtlaması için {clinic.data.name} kliniğine iletilir. Ayrıntılar: <a href={`/${clinic.slug}/privacy`} target="_blank">KVKK aydınlatma metni</a>.</p>;
const Contact: FC = () => (
  <div class="grid"><Field label="Adın soyadın" name="owner" required maxlength={80} autocomplete="name" /><Field label="Telefonun" name="phone" type="tel" required maxlength={30} autocomplete="tel" /></div>
);
const Sent: FC<{ clinic: Clinic; children?: Child }> = ({ clinic, children }) => (
  <div class="sheet" role="status"><h1>Talebin kliniğe ulaştı</h1><p>{children}</p><p>Acele ediyorsan ara: <Call clinic={clinic} value={clinic.data.phone} /></p><p><a href={`/${clinic.slug}`}>Ana sayfaya dön</a></p></div>
);

/** Takes a public form: person check, limits, then one row for the clinic. */
async function receive(c: Context<Env>, kind: string, work: (clinic: Clinic, data: Data) => Promise<Data> | Data) {
  const clinic = await load(c);
  if (clinic === DEMO) throw new Problem('Bu örnek bir klinik, talepler gönderilmez.');
  const form = await c.req.parseBody();
  await checkHuman(c.env, form);
  if (!(await allow(c.env, `request:${clinic.id}:${ip(c)}`, 10, 3600))) throw new Problem('Kısa sürede çok fazla talep gönderildi. Lütfen kliniği telefonla ara.', 429);
  await add(c.env, clinic.id, kind, await work(clinic, parse(KINDS[kind].fields, form)), 'new');
}

const AGE = (born: unknown) => {
  const months = Math.floor((now() - Date.parse(String(born)) / 1000) / (30.44 * 86400));
  return months < 0 ? '' : months < 12 ? `${months} aylık` : `${Math.floor(months / 12)} yaşında`;
};

export function siteRoutes(app: Hono<Env>) {
  app.get('/:slug', async (c) => {
    const clinic = await load(c);
    const { data, slug } = clinic;
    const home = `/${slug}`;
    const [services, doctors, packages, products, questions] = await Promise.all(['services', 'doctors', 'packages', 'products', 'questions'].map((kind) => content(c, clinic, kind)));
    const description = (data.tagline ? `${data.tagline}. ` : '') + `${data.name}, ${data.district}, ${data.city}. Online randevu talebi, çalışma saatleri ve iletişim.`;
    return c.html(
      <Frame clinic={clinic} title={`${data.name} | ${data.district}, ${data.city}`} description={description} path={home} structured={clinic === DEMO ? undefined : {
        '@context': 'https://schema.org', '@type': 'VeterinaryCare', name: data.name, url: ORIGIN + home, telephone: `+${data.phone}`, address: { '@type': 'PostalAddress', streetAddress: data.address, addressLocality: data.district, addressRegion: data.city, addressCountry: 'TR' },
      }}>
        <section class={`clinic-hero${data.cover ? ' with-cover' : ''}`}><div class="wrap">
          <div>
            <p class="status">{openNow(data) ? 'Şu an çalışma saatlerinde' : 'Şu an kapalı'}{hoursOn(data, dayKey(now())) && `, bugün ${hoursOn(data, dayKey(now())).replace('-', ' - ')}`}</p>
            <h1>{data.tagline || data.name}</h1>
            {data.about && <p class="lead">{data.about}</p>}
            <p class="actions"><a class="btn light" href={`${home}/appointment`}>Randevu iste</a><Call clinic={clinic} value={data.phone} class="btn quiet">Ara: {showPhone(data.phone)}</Call></p>
            {data.emergency && <p class="emergency">Acil durumda: <Call clinic={clinic} value={data.emergency} /></p>}
          </div>
          {data.cover && <img src={`${home}/media/${data.cover}`} alt={`${data.name} klinik fotoğrafı`} />}
        </div></section>
        {services.length > 0 && <section class="wrap rows" id="services"><h2>Hizmetler</h2><dl>{services.map(({ data: item }) => <div><dt>{item.name as string}</dt><dd>{item.about as string}{item.minutes && <small>Yaklaşık {item.minutes as number} dakika</small>}</dd></div>)}</dl></section>}
        {packages.length > 0 && <section class="tinted"><div class="wrap block"><h2>Sağlık paketleri</h2><div class="plans">{packages.map(({ data: item }) => <div><h3>{item.name as string}</h3>{item.who && <p>{item.who as string}</p>}<ul class="bars">{lines(item.items).map((line) => <li>{line}</li>)}</ul></div>)}</div><p class="aside">Fiyat ve kapsam için kliniğe sor.</p></div></section>}
        {doctors.length > 0 && <section class="wrap rows"><h2>Hekimler</h2><dl>{doctors.map(({ data: item }) => <div><dt>{item.name as string}{item.role && <small>{item.role as string}</small>}</dt><dd>{item.about as string}</dd></div>)}</dl></section>}
        {products.length > 0 && <section class="wrap rows"><h2>Klinikte bulunanlar</h2><div><ul class="list">{products.map(({ data: item }) => <li><div><strong>{item.name as string}</strong><small>{item.about as string}</small></div>{item.price !== null && item.price !== undefined && <strong>{money(item.price as number)}</strong>}</li>)}</ul><p class="aside">Satış klinikte yapılır. Stok ve güncel fiyat için ara.</p></div></section>}
        <section class="wrap rows" id={services.length ? undefined : 'services'}><h2>Uzaktan yapabileceklerin</h2><dl>
          <div><dt><a href={`${home}/appointment`}>Randevu iste</a></dt><dd>Gün ve saat öner, klinik seni arayıp kesinleştirsin.</dd></div>
          <div><dt><a href={`${home}/refill`}>Reçete yenileme iste</a></dt><dd>Biten ilaç ya da mamayı yaz. Reçeteye hekim karar verir.</dd></div>
          {data.tools && <div><dt><a href={`${home}/guide`}>Acil durum rehberi ve hesaplayıcılar</a></dt><dd>Hangi belirtide beklememek gerektiğini ve çikolata riskini öğren.</dd></div>}
          {clinic === DEMO && <div><dt>Hastalara gönderilen sayfalar</dt><dd><a href="/demo/passport/sample">Sağlık karnesi</a>, <a href="/demo/lab/sample">tahlil sonucu</a> ve <a href="/demo/stay/sample">yatan hasta takibi</a> örneklerine bak.</dd></div>}
        </dl></section>
        {questions.length > 0 && <section class="wrap rows"><h2>Sorular</h2><div>{questions.map(({ data: item }) => <details><summary>{item.question as string}</summary>{lines(item.answer).map((line) => <p>{line}</p>)}</details>)}</div></section>}
      </Frame>,
    );
  });

  app.get('/:slug/appointment', async (c) => {
    c.header('cache-control', 'no-store');
    const clinic = await load(c);
    const names = [...new Set([GENERAL, ...(await content(c, clinic, 'services')).map((saved) => String(saved.data.name))])];
    const today = dayKey(now());
    return c.html(
      <Frame clinic={clinic} title={`Randevu iste | ${clinic.data.name}`} description={`${clinic.data.name} için online randevu talebi.`} path={`/${clinic.slug}/appointment`}>
        <div class="narrow block">{c.req.query('sent') ? <Sent clinic={clinic}>Klinik seni arayıp randevunu kesinleştirecek. Onay gelmeden randevu kesin değildir.</Sent> : (
          <>
            <h1>Randevu iste</h1>
            <p>Uygun gün ve saati öner. Klinik seni arayıp kesinleştirir. Acil bir durum varsa form doldurma, <Call clinic={clinic} value={clinic.data.emergency || clinic.data.phone}>hemen ara</Call>.</p>
            <form method="post" class="stack">
              <div class="grid"><Field label="Hastanın adı" name="pet" required maxlength={40} /><Field label="Tür" name="species" as="select" options={SPECIES} /></div>
              <Field label="Neden geliyorsun?" name="service" as="select" options={names.map((name) => [name, name])} />
              <div class="grid"><Field label="Gün" name="date" type="date" required min={today} max={shift(today, BOOKING_DAYS)} /><Field label="Saat" name="time" type="time" required step={900} /></div>
              <p class="hint">{DAYS.map(([key, name]) => `${name}: ${clinic.data[key] ? clinic.data[key].replace('-', ' - ') : 'kapalı'}`).join('. ')}.</p>
              <Contact /><Field label="Not" name="note" as="textarea" maxlength={500} hint="İsteğe bağlı. Belirtileri kısaca yazabilirsin." />
              <Human c={c} /><Notice clinic={clinic} /><button class="btn accent">Talebi gönder</button>
            </form>
          </>
        )}</div>
      </Frame>,
    );
  });
  app.post('/:slug/appointment', async (c) => {
    await receive(c, 'appointments', async (clinic, data) => {
      const today = dayKey(now());
      const { date: wanted, time } = data as Record<string, string>;
      if (wanted < today || wanted > shift(today, BOOKING_DAYS)) throw new Problem(`Gün, bugün ile ${BOOKING_DAYS} gün sonrası arasında olmalı.`);
      if (wanted === today && time <= clock(now())) throw new Problem('Seçtiğin saat geçti.');
      const hours = hoursOn(clinic.data, wanted);
      if (!hours) throw new Problem('Klinik seçtiğin gün kapalı.');
      if (!/^\d\d:\d\d$/.test(time) || !within(hours, time)) throw new Problem(`O gün çalışma saatleri ${hours.replace('-', ' - ')}.`);
      if (data.service !== GENERAL && !(await list(c.env, clinic.id, 'services')).some((saved) => saved.data.name === data.service)) throw new Problem('Seçim geçersiz.');
      return data;
    });
    return c.redirect(`/${c.req.param('slug')}/appointment?sent=1`, 303);
  });

  app.get('/:slug/refill', async (c) => {
    c.header('cache-control', 'no-store');
    const clinic = await load(c);
    return c.html(
      <Frame clinic={clinic} title={`Reçete yenileme iste | ${clinic.data.name}`} description={`${clinic.data.name} için reçete ve mama yenileme talebi.`} path={`/${clinic.slug}/refill`}>
        <div class="narrow block">{c.req.query('sent') ? <Sent clinic={clinic}>Hekim talebini inceleyip sana dönecek. Muayene gerekebilir.</Sent> : (
          <>
            <h1>Reçete yenileme iste</h1>
            <p>Biten ilacı ya da mamayı yaz. Reçeteye hekim karar verir; buradan ilaç satılmaz.</p>
            <form method="post" class="stack">
              <div class="grid"><Field label="Hastanın adı" name="pet" required maxlength={40} /><Field label="Tür" name="species" as="select" options={SPECIES} /></div>
              <Field label="Hangi ilaç ya da mama?" name="medicine" required maxlength={120} hint="Kutudaki adı yaz." />
              <Contact /><Field label="Not" name="note" as="textarea" maxlength={500} /><Human c={c} /><Notice clinic={clinic} /><button class="btn accent">Talebi gönder</button>
            </form>
          </>
        )}</div>
      </Frame>,
    );
  });
  app.post('/:slug/refill', async (c) => {
    await receive(c, 'refills', (_, data) => data);
    return c.redirect(`/${c.req.param('slug')}/refill?sent=1`, 303);
  });

  app.get('/:slug/guide', async (c) => {
    const clinic = await load(c);
    if (!clinic.data.tools) throw new Problem('Bu sayfa kapalı.', 404);
    return c.html(
      <Frame clinic={clinic} title={`Acil durum rehberi | ${clinic.data.name}`} description="Kedi ve köpekte beklenmemesi gereken belirtiler, çikolata riski, günlük kalori ve AB seyahat takvimi." path={`/${clinic.slug}/guide`} scripts={['tools']}>
        <Guide call={<Call clinic={clinic} value={clinic.data.emergency || clinic.data.phone} class="btn accent">Kliniği ara: {showPhone(clinic.data.emergency || clinic.data.phone)}</Call>} />
      </Frame>,
    );
  });

  app.get('/:slug/privacy', async (c) => {
    const clinic = await load(c);
    const { data } = clinic;
    return c.html(
      <Frame clinic={clinic} title={`KVKK aydınlatma metni | ${data.name}`} hidden>
        <div class="narrow block prose">
          <h1>KVKK aydınlatma metni</h1>
          <p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 10. maddesi uyarınca hazırlandı. Veri sorumlusu {data.name} kliniğidir ({data.address}, {data.district}, {data.city}).</p>
          <h2>İşlenen veriler</h2>
          <ul class="bars"><li>Formlarda yazdığın ad, telefon, hayvanının bilgileri ve notun.</li><li>Kliniğin açtığı kayıtlar: sağlık karnesi, tahlil ve yatış bilgileri ile adın ve telefonun.</li><li>Teknik kayıt: siteyi sunan altyapı IP adresini ve istek bilgisini işler.</li></ul>
          <h2>Amaç ve hukuki sebep</h2>
          <p>Bilgilerin; randevu ve reçete talebini yanıtlamak, hayvanının sağlık kaydını tutmak ve kayıp hayvanı sahibine ulaştırmak için işlenir. Hukuki sebep, sözleşmenin kurulması ve ifası (m.5/2-c), kliniğin yasal yükümlülükleri (m.5/2-ç) ve temel haklarına zarar vermemek kaydıyla meşru menfaattir (m.5/2-f).</p>
          <h2>Aktarım</h2>
          <p>Klinik bu siteyi 11Clinics ile işletir. 11Clinics'i sunan 11Hopem ve altyapı sağlayıcısı Cloudflare, verileri klinik adına işler. Veriler Avrupa Birliği'ndeki sunucularda durur, yani yurt dışına aktarılır. Reklam için kullanılmaz.</p>
          <h2>Süre</h2>
          <p>Formdan gelen talepler en geç 12 ay sonra kendiliğinden silinir. Karne, tahlil ve yatış kayıtlarını klinik silene kadar durur. Yedekler 14 gün sonra silinir.</p>
          <h2>Gizli bağlantılar</h2>
          <p>Karne, tahlil ve yatan hasta sayfaları tahmin edilemeyen bağlantılarla açılır. Bağlantıyı alan herkes sayfayı görebilir; adın ve telefonun orada yazmaz. Klinikten bağlantının yenilenmesini isteyebilirsin.</p>
          <h2>Hakların</h2>
          <p>KVKK m.11 kapsamında verilerini öğrenebilir, düzeltilmesini ya da silinmesini isteyebilir, işlenmesine itiraz edebilirsin. Başvurunu kliniğe yap: <Call clinic={clinic} value={data.phone} />{data.email && `, ${data.email}`}.</p>
        </div>
      </Frame>,
    );
  });

  app.get('/:slug/media/:file', async (c) => {
    const clinic = await load(c);
    const file = c.req.param('file');
    if (file !== clinic.data.logo && file !== clinic.data.cover) throw new Problem('Bu görsel yok.', 404);
    const object = await c.env.FILES.get(mediaKey(clinic.id, file));
    if (!object) throw new Problem('Bu görsel yok.', 404);
    return c.body(object.body, 200, { 'content-type': IMAGE_TYPES[file.split('.').pop()!], 'cache-control': clinic.published ? 'public, max-age=86400' : 'no-store' });
  });

  app.get('/:slug/passport/:token', async (c) => {
    const { clinic, saved: { data, token } } = await shared(c, 'passports');
    const today = dayKey(now());
    const vaccines = [...((data.vaccines ?? []) as Row[])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const latest = new Set<string>();
    const status = (row: Row) => {
      const first = !latest.has(String(row.name));
      latest.add(String(row.name));
      if (!first || !row.next) return null;
      return String(row.next) < today ? <span class="tag bad">Zamanı geçti</span> : String(row.next) <= shift(today, 30) ? <span class="tag warn">Yaklaştı</span> : <span class="tag good">Güncel</span>;
    };
    const facts = [label(SPECIES, data.species), data.breed, data.born && AGE(data.born), data.sex && label(SEXES, data.sex)].filter(Boolean).join(', ');
    return c.html(
      <Frame clinic={clinic} title={`${data.pet}, sağlık karnesi`} hidden>
        <div class="narrow block">
          {c.req.query('sent') && <p class="notice" role="status">Bildirimin kliniğe ulaştı, sahibine onlar haber verecek. Teşekkürler.</p>}
          <article class="sheet">
            <div class="title"><div><h1>{data.pet as string}</h1><p>{facts}</p></div><button type="button" class="btn second small no-print" data-print>Yazdır</button></div>
            {data.allergies && <p class="problem"><strong>Alerji ve sürekli hastalık:</strong> {data.allergies as string}</p>}
            <h2>Aşılar ve parazit uygulamaları</h2>
            {vaccines.length ? <div class="table"><table><thead><tr><th>Uygulama</th><th>Yapıldı</th><th>Sıradaki</th></tr></thead><tbody>{vaccines.map((row) => <tr><td>{row.name}</td><td>{showDay(String(row.date))}</td><td>{row.next ? showDay(String(row.next)) : ''} {status(row)}</td></tr>)}</tbody></table></div> : <p>Henüz uygulama işlenmemiş.</p>}
            {data.note && <><h2>Hekim notu</h2><p>{data.note as string}</p></>}
            <p class="hint">Bu karneyi {clinic.data.name} hazırlar. Resmî pasaportun ya da Bakanlık kaydının yerine geçmez.</p>
          </article>
          <details class="sheet no-print"><summary>Bu hayvanı buldum</summary>
            <p>Nerede bulduğunu yaz. Bilgilerin yalnız kliniğe gider, sahibine onlar ulaşır.</p>
            <form method="post" action={`/${clinic.slug}/passport/${token}/found`} class="stack"><Field label="Nerede buldun?" name="place" required maxlength={200} /><Contact /><Field label="Hayvanın durumu" name="note" as="textarea" maxlength={500} /><Human c={c} /><Notice clinic={clinic} /><button class="btn accent">Kliniğe bildir</button></form>
          </details>
        </div>
      </Frame>,
    );
  });
  app.post('/:slug/passport/:token/found', async (c) => {
    const { saved } = await shared(c, 'passports');
    await receive(c, 'finds', (_, data) => ({ ...data, pet: saved.data.pet, passport: saved.id }));
    return c.redirect(`/${c.req.param('slug')}/passport/${saved.token}?sent=1`, 303);
  });

  app.get('/:slug/lab/:token', async (c) => {
    const { clinic, saved: { data } } = await shared(c, 'labs');
    const verdict = (row: Row) => {
      const value = Number(row.value);
      if (row.low === null && row.high === null) return null;
      if (row.low !== null && value < Number(row.low)) return <span class="tag warn">Düşük</span>;
      if (row.high !== null && value > Number(row.high)) return <span class="tag warn">Yüksek</span>;
      return <span class="tag good">Aralıkta</span>;
    };
    const range = (row: Row) => (row.low !== null && row.high !== null ? `${plain(Number(row.low), 3)} - ${plain(Number(row.high), 3)}` : row.low !== null ? `en az ${plain(Number(row.low), 3)}` : row.high !== null ? `en çok ${plain(Number(row.high), 3)}` : '');
    return c.html(
      <Frame clinic={clinic} title={`${data.pet}, ${data.test}`} hidden>
        <div class="narrow block"><article class="sheet">
          <div class="title"><div><h1>{data.pet as string}</h1><p>{data.test as string}, {showDay(String(data.date))}{data.vet && `, ${data.vet}`}</p></div><button type="button" class="btn second small no-print" data-print>Yazdır</button></div>
          {(data.results as Row[]).length > 0 && <div class="table"><table><thead><tr><th>Değer</th><th class="num">Sonuç</th><th>Beklenen aralık</th><th></th></tr></thead><tbody>{(data.results as Row[]).map((row) => <tr><td>{row.name}</td><td class="num">{plain(Number(row.value), 3)} {row.unit}</td><td>{range(row)}</td><td>{verdict(row)}</td></tr>)}</tbody></table></div>}
          {data.summary && <><h2>Hekim değerlendirmesi</h2>{lines(data.summary).map((line) => <p>{line}</p>)}</>}
          <p class="hint">Aralık dışı bir değer tek başına hastalık anlamına gelmez. Sonucu hekiminle konuş: <Call clinic={clinic} value={clinic.data.phone} /></p>
        </article></div>
      </Frame>,
    );
  });

  app.get('/:slug/stay/:token', async (c) => {
    const { clinic, saved: { data, updated_at: updated } } = await shared(c, 'stays');
    const log = [...((data.log ?? []) as Row[])].sort((a, b) => String(b.at).localeCompare(String(a.at)));
    const at = (value: unknown) => dateTime(Date.parse(`${value}:00+03:00`) / 1000);
    return c.html(
      <Frame clinic={clinic} title={`${data.pet}, yatan hasta`} hidden>
        <div class="narrow block"><article class="sheet">
          <h1>{data.pet as string}</h1>
          <p class="verdict">{label(HEALTH, data.health)}</p>
          <dl class="facts">
            <div><dt>Yatış</dt><dd>{showDay(String(data.admitted))}</dd></div>
            {data.leaving && <div><dt>Beklenen taburcu</dt><dd>{showDay(String(data.leaving))}</dd></div>}
            {data.vet && <div><dt>Hekim</dt><dd>{data.vet as string}</dd></div>}
            {data.reason && <div><dt>Neden</dt><dd>{data.reason as string}</dd></div>}
            {data.visiting && <div><dt>Ziyaret</dt><dd>{data.visiting as string}</dd></div>}
          </dl>
          <h2>Takip notları</h2>
          {log.length ? <ul class="list">{log.map((row) => <li><div><strong>{at(row.at)}</strong>{row.note && <p>{row.note}</p>}<small>{[row.temp && `Ateş ${plain(Number(row.temp))} °C`, row.pulse && `Nabız ${row.pulse}`, row.breath && `Solunum ${row.breath}`].filter(Boolean).join(', ')}</small></div></li>)}</ul> : <p>Henüz not girilmemiş.</p>}
          <p class="hint">Son güncelleme: {updated ? dateTime(updated) : date(now())}. Sayfa klinik not girdikçe değişir. Sorun için ara: <Call clinic={clinic} value={clinic.data.phone} /></p>
        </article></div>
      </Frame>,
    );
  });
}
