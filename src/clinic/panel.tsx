// Created by 11Hopem
import type { Context, Hono } from 'hono';
import type { FC } from 'hono/jsx';
import { audit, me, member } from '../core/auth.tsx';
import { all, run } from '../core/db.ts';
import { Copy, Empty, Field, ORIGIN, Remove, Shell } from '../core/layout.tsx';
import { Qr } from '../core/qr.tsx';
import type { Env } from '../core/types.ts';
import { callLink, choice, date, dayKey, now, Problem, randomId, shift, showDay, showPhone } from '../core/util.ts';
import { KINDS, kindsOf, parse, rowsShown, STATES, type Column, type Data, type Field as FieldShape, type Row } from './kinds.ts';
import { add, COLORS, DAYS, get, list, mine, requests, saveClinic, saveImage, type Clinic, type ClinicData, type Saved } from './store.ts';

const own = async (c: Context<Env>): Promise<Clinic> => {
  const clinic = await mine(c.env, me(c));
  if (!clinic) throw new Problem('Önce klinik bilgilerini kaydet.');
  return clinic;
};
const kindOf = (c: Context<Env>) => {
  const key = c.req.param('kind')!;
  if (!Object.hasOwn(KINDS, key)) throw new Problem('Bu bölüm yok.', 404);
  return { key, kind: KINDS[key] };
};
const record = async (c: Context<Env>) => {
  const clinic = await own(c);
  const { key, kind } = kindOf(c);
  const saved = await get(c.env, clinic.id, key, c.req.param('id')!);
  if (!saved) throw new Problem('Bu kayıt bulunamadı.', 404);
  return { clinic, key, kind, saved };
};

const INPUT: Record<string, Record<string, unknown>> = { number: { inputmode: 'decimal' }, date: { type: 'date' }, moment: { type: 'datetime-local' }, phone: { type: 'tel', maxlength: 30 } };
const shown = (value: unknown) => (typeof value === 'number' ? String(value).replace('.', ',') : (value as string | null));

const Input: FC<{ field: Column; value: unknown }> = ({ field, value }) => {
  const { name, label, type = 'text', hint, required, max, options } = field;
  if (type === 'select') return <Field label={label} name={name} hint={hint} as="select" options={options} value={value as string} />;
  if (type === 'area') return <Field label={label} name={name} hint={hint} as="textarea" maxlength={max} required={required} value={value as string} />;
  return <Field label={label} name={name} hint={hint} required={required} value={type === 'phone' && value ? showPhone(String(value)) : shown(value)} {...(INPUT[type] ?? { maxlength: max })} />;
};

const Rows: FC<{ field: FieldShape; rows: Row[] }> = ({ field, rows }) => (
  <fieldset class="rows-field">
    <legend>{field.label}</legend>
    <div class="table"><table class="edit">
      <thead><tr>{field.columns!.map((column) => <th>{column.label}</th>)}</tr></thead>
      <tbody>{Array.from({ length: rowsShown(field, rows.length) }, (_, i) => (
        <tr>{field.columns!.map((column) => <td><input name={`${field.name}.${i}.${column.name}`} aria-label={`${column.label}, ${i + 1}. satır`} value={shown(rows[i]?.[column.name]) ?? ''} {...(INPUT[column.type ?? ''] ?? { maxlength: column.max })} /></td>)}</tr>
      ))}</tbody>
    </table></div>
    <small>Boş satırlar kaydedilmez. Bir satırı silmek için içini boşalt. Kaydedince yeni boş satırlar açılır.</small>
  </fieldset>
);

const Fields: FC<{ fields: FieldShape[]; data?: Data }> = ({ fields, data = {} }) => (
  <>
    <div class="grid">{fields.filter((field) => field.type !== 'rows' && field.type !== 'area').map((field) => <Input field={field as Column} value={data[field.name]} />)}</div>
    {fields.filter((field) => field.type === 'rows').map((field) => <Rows field={field} rows={(data[field.name] ?? []) as Row[]} />)}
    {fields.filter((field) => field.type === 'area').map((field) => <Input field={field as Column} value={data[field.name]} />)}
  </>
);

const HERE: Record<string, string> = { passports: '/app/passports', labs: '/app/labs', stays: '/app/stays' };
const here = (key: string) => (KINDS[key].group === 'request' ? '/app' : HERE[key] ?? '/app/clinic');

const SiteTabs: FC<{ at: string }> = ({ at }) => (
  <nav class="tabs" aria-label="Site bölümleri">
    <a href="/app/clinic" aria-current={at === 'clinic' ? 'page' : undefined}>Bilgiler</a>
    {kindsOf('site').map(([key, kind]) => <a href={`/app/${key}`} aria-current={at === key ? 'page' : undefined}>{kind.title}</a>)}
  </nav>
);

const message = (clinic: Clinic, key: string, data: Data) => {
  if (key === 'appointments') return `Merhaba, ${clinic.data.name}. ${data.pet} için ${showDay(String(data.date))} ${data.time} randevu talebinizi aldık.`;
  if (key === 'refills') return `Merhaba, ${clinic.data.name}. ${data.pet} için reçete talebinizi aldık.`;
  return `Merhaba, ${clinic.data.name}. Bulduğunuz hayvan için arıyoruz.`;
};
const chat = (phone: unknown, body: string) => `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;

const Reach: FC<{ data: Data; body: string }> = ({ data, body }) => (data.phone ? (
  <span class="row"><a href={callLink(String(data.phone))}>{showPhone(String(data.phone))}</a><a href={chat(data.phone, body)} rel="noopener">WhatsApp</a></span>
) : null);

const Request: FC<{ clinic: Clinic; saved: Saved }> = ({ clinic, saved }) => {
  const { kind: key, data, state } = saved;
  const steps: Record<string, [string, string][]> = {
    new: key === 'appointments' ? [['confirmed', 'Onayla'], ['refused', 'Reddet']] : [['done', 'Tamamlandı']],
    confirmed: [['done', 'Tamamlandı'], ['refused', 'İptal et']], refused: [['new', 'Yeniden aç']], done: [['new', 'Yeniden aç']],
  };
  return (
    <li>
      <div>
        <strong>{KINDS[key].name(data)}{data.date ? `, ${showDay(String(data.date))} ${data.time}` : ''}</strong>
        <small>{[KINDS[key].one, KINDS[key].line(data)].filter(Boolean).join(': ')}</small>
        {data.note && <p class="quote">{data.note as string}</p>}
        <small>{data.owner as string}, {date(saved.created_at)} tarihinde yazdı{data.passport && <>. <a href={`/app/passports/${data.passport}`}>Karnesini aç</a></>}</small>
      </div>
      <Reach data={data} body={message(clinic, key, data)} />
      <span class={`tag ${STATES[state]?.[0]}`}>{STATES[state]?.[1]}</span>
      <span class="row">
        {steps[state].map(([next, name]) => <form method="post" action={`/app/${key}/${saved.id}/state`}><input type="hidden" name="state" value={next} /><button class="link">{name}</button></form>)}
        <Remove action={`/app/${key}/${saved.id}/remove`} what="Bu talep" />
      </span>
    </li>
  );
};

const publicPath = (clinic: Clinic, saved: Saved) => `/${clinic.slug}/${KINDS[saved.kind].page}/${saved.token}`;
const share = (clinic: Clinic, saved: Saved) => `Merhaba, ${clinic.data.name}. ${saved.data.pet} için hazırladığımız sayfa: ${ORIGIN}${publicPath(clinic, saved)}`;

/** Vaccines that fall due soon or ran out lately, nearest first. */
async function due(c: Context<Env>, clinic: Clinic) {
  const today = dayKey(now());
  return all<{ id: string; pet: string; phone: string; name: string; next: string }>(c.env.DB, `SELECT r.id, json_extract(r.data, '$.pet') AS pet, json_extract(r.data, '$.phone') AS phone, json_extract(v.value, '$.name') AS name, json_extract(v.value, '$.next') AS next
    FROM records r, json_each(r.data, '$.vaccines') v WHERE r.clinic_id = ? AND r.kind = 'passports' AND next BETWEEN ? AND ?
      AND NOT EXISTS (SELECT 1 FROM json_each(r.data, '$.vaccines') w WHERE json_extract(w.value, '$.name') = json_extract(v.value, '$.name') AND json_extract(w.value, '$.date') > json_extract(v.value, '$.date'))
    ORDER BY next LIMIT 50`, clinic.id, shift(today, -30), shift(today, 30));
}

const missing = (data: ClinicData) => [!data.license && 'çalışma izni numarası', !data.weekday && !data.saturday && !data.sunday && 'çalışma saatleri'].filter(Boolean).join(' ve ');

const ClinicForm: FC<{ clinic: Clinic | null }> = ({ clinic }) => {
  const data = clinic?.data;
  const tel = (value?: string) => value && showPhone(value);
  return (
    <form method="post" action="/app/clinic" class="stack wide-form">
      <div class="grid">
        <Field label="Klinik adı" name="name" required maxlength={80} value={data?.name} />
        <Field label="Site adresi" name="slug" maxlength={40} value={clinic?.slug} pattern="[a-z0-9\-]+" hint={`${ORIGIN.slice(8)}/ sonrasına gelir. Boş bırakırsan addan üretilir. Sonradan değiştirirsen eski bağlantılar açılmaz.`} />
        <Field label="Çalışma izni numarası" name="license" maxlength={60} value={data?.license} hint="Sitede görünür. Yayına almak için gerekli." />
        <Field label="Kısa tanıtım" name="tagline" maxlength={120} value={data?.tagline} hint="Tek cümle, sitenin en üstünde görünür." />
      </div>
      <Field label="Hakkında" name="about" as="textarea" maxlength={1200} value={data?.about} />
      <div class="grid">
        <Field label="İl" name="city" required maxlength={40} value={data?.city} />
        <Field label="İlçe" name="district" required maxlength={40} value={data?.district} />
        <Field label="Adres" name="address" required maxlength={240} value={data?.address} />
        <Field label="Telefon" name="phone" type="tel" required value={tel(data?.phone)} />
        <Field label="Acil telefonu" name="emergency" type="tel" value={tel(data?.emergency)} hint="Yalnız mesai dışında da açtığın bir numara varsa yaz." />
        <Field label="WhatsApp numarası" name="whatsapp" type="tel" value={tel(data?.whatsapp)} />
        <Field label="E-posta" name="email" type="email" maxlength={120} value={data?.email} />
        <Field label="Instagram kullanıcı adı" name="instagram" maxlength={60} value={data?.instagram} />
      </div>
      <fieldset class="hours"><legend>Çalışma saatleri</legend>
        {DAYS.map(([key, name]) => { const [from, to] = (data?.[key] ?? '').split('-'); return <div class="inline"><span>{name}</span><input type="time" name={`${key}.from`} aria-label={`${name} açılış`} value={from} /><input type="time" name={`${key}.to`} aria-label={`${name} kapanış`} value={to} /></div>; })}
        <small>Kapalı günleri boş bırak. Randevu formu yalnız bu saatleri kabul eder.</small>
      </fieldset>
      <fieldset><legend>Site rengi</legend><div class="swatches">{COLORS.map(([hex, name], i) => <label><input type="radio" name="color" value={hex} checked={data ? data.color === hex : i === 0} /><i style={`background:${hex}`} />{name}</label>)}</div></fieldset>
      <label class="check"><input type="checkbox" name="tools" checked={data?.tools ?? true} /> <span>Sitemde hesaplayıcılar ve acil durum rehberi olsun. Metinleri yayımlamadan önce <a href="/demo/guide" target="_blank">oku</a>; hekim olarak uygun bulmuyorsan kapat.</span></label>
      <button class="btn">Kaydet</button>
    </form>
  );
};

const ImageForm: FC<{ clinic: Clinic; which: 'logo' | 'cover'; label: string; hint: string }> = ({ clinic, which, label, hint }) => (
  <div>
    {clinic.data[which] && <img class={`preview ${which}`} src={`/${clinic.slug}/media/${clinic.data[which]}`} alt={`${label} önizlemesi`} />}
    <form method="post" action={`/app/clinic/image/${which}`} enctype="multipart/form-data" class="inline"><Field label={label} name="file" type="file" accept="image/jpeg,image/png,image/webp" data-image={which === 'logo' ? 400 : 1600} required hint={hint} /><button class="btn second">Yükle</button></form>
    {clinic.data[which] && <Remove action={`/app/clinic/image/${which}/remove`} what={label} />}
  </div>
);

export function panelRoutes(app: Hono<Env>) {
  app.use('/app', member).use('/app/*', member);

  app.get('/app', async (c) => {
    const clinic = await mine(c.env, me(c));
    if (!clinic) return c.redirect(`/app/clinic${c.req.query('m') ? '?m=welcome' : ''}`, 303);
    const closed = c.req.query('show') === 'closed';
    const today = dayKey(now());
    const items = await requests(c.env, clinic.id, closed);
    const pending = items.filter((saved) => saved.state === 'new');
    const agenda = items.filter((saved) => saved.state === 'confirmed').sort((a, b) => `${a.data.date}${a.data.time}`.localeCompare(`${b.data.date}${b.data.time}`));
    const reminders = await due(c, clinic);
    return c.html(
      <Shell c={c} title={closed ? 'Kapanan talepler' : 'Talepler'} here="/app" aside={<a class="btn second" href={closed ? '/app' : '/app?show=closed'}>{closed ? 'Açık taleplere dön' : 'Kapananlar'}</a>}>
        {!clinic.published && <p class="problem">Siten henüz yayında değil, talep gelmez. <a href="/app/clinic">Bilgileri tamamla ve yayına al</a></p>}
        {closed ? (items.length ? <ul class="list">{items.map((saved) => <Request clinic={clinic} saved={saved} />)}</ul> : <Empty title="Kapanan talep yok" />) : (
          <>
            {pending.length ? <ul class="list">{pending.map((saved) => <Request clinic={clinic} saved={saved} />)}</ul> : <Empty title="Yanıt bekleyen talep yok"><p>Sitendeki formlardan gelen randevu, reçete ve bulundu bildirimleri burada görünür. E-posta ya da SMS göndermiyoruz, bu sayfaya ara ara bak.</p></Empty>}
            <section class="panel spaced"><h2>Onaylanan randevular</h2>{agenda.length ? <ul class="list">{agenda.map((saved) => <Request clinic={clinic} saved={saved} />)}</ul> : <p class="aside">Onayladığın randevular gün sırasıyla burada durur.</p>}</section>
            <section class="panel"><h2>Aşı zamanı gelenler</h2>
              {reminders.length ? <ul class="list">{reminders.map((item) => (
                <li><div><strong><a href={`/app/passports/${item.id}`}>{item.pet}</a></strong><small>{item.name}</small></div>
                  <span class={`tag ${item.next < today ? 'bad' : 'warn'}`}>{showDay(item.next)}</span>
                  <Reach data={{ phone: item.phone }} body={`Merhaba, ${clinic.data.name}. ${item.pet} için ${item.name} zamanı: ${showDay(item.next)}. Randevu için bize yazabilirsiniz.`} /></li>
              ))}</ul> : <p class="aside">Karnelerde sıradaki tarihi son 30 günde geçmiş ya da önümüzdeki 30 günde gelecek uygulama yok.</p>}
            </section>
          </>
        )}
      </Shell>,
    );
  });

  app.get('/app/clinic', async (c) => {
    const clinic = await mine(c.env, me(c));
    const lacks = clinic && missing(clinic.data);
    return c.html(
      <Shell c={c} title={clinic ? 'Site' : 'Kliniğini tanıt'} here="/app/clinic" aside={clinic && <a class="btn second" href={`/${clinic.slug}`}>{clinic.published ? 'Siteyi aç' : 'Önizle'}</a>}>
        {clinic && <SiteTabs at="clinic" />}
        {clinic && (
          <section class="panel spaced">
            <h2>{clinic.published ? 'Siten yayında' : 'Siten yayında değil'}</h2>
            <p class="code"><code>{`${ORIGIN}/${clinic.slug}`}</code>{clinic.published === 1 && <Copy value={`${ORIGIN}/${clinic.slug}`} label="Adresi kopyala" />}</p>
            {clinic.published ? <form method="post" action="/app/clinic/publish"><input type="hidden" name="published" value="0" /><button class="btn second">Yayından kaldır</button></form>
              : lacks ? <p>Yayına almak için eksik: {lacks}.</p>
                : <form method="post" action="/app/clinic/publish" class="stack"><input type="hidden" name="published" value="1" /><label class="check"><input type="checkbox" name="sure" required /> <span>Bu kliniği temsil etmeye yetkiliyim ve yazdığım bilgiler doğru.</span></label><button class="btn">Yayına al</button></form>}
          </section>
        )}
        <section class="panel"><h2>Klinik bilgileri</h2><ClinicForm clinic={clinic} /></section>
        {clinic && <section class="panel"><h2>Görseller</h2><div class="split-forms"><ImageForm clinic={clinic} which="cover" label="Kapak fotoğrafı" hint="Yatay bir fotoğraf. İnsan görünüyorsa onayını al." /><ImageForm clinic={clinic} which="logo" label="Logo" hint="Kare bir görsel iyi durur." /></div></section>}
      </Shell>,
    );
  });
  app.post('/app/clinic', async (c) => {
    await saveClinic(c.env, me(c), await c.req.parseBody());
    return c.redirect('/app/clinic?m=saved', 303);
  });
  app.post('/app/clinic/publish', async (c) => {
    const clinic = await own(c);
    const form = await c.req.parseBody();
    const published = Number(choice(form, 'published', ['0', '1']));
    if (published && missing(clinic.data)) throw new Problem(`Yayına almak için eksik: ${missing(clinic.data)}.`);
    if (published && !form.sure) throw new Problem('Yayına almak için kliniği temsil etmeye yetkili olduğunu onaylamalısın.');
    await run(c.env.DB, 'UPDATE clinics SET published = ? WHERE id = ?', published, clinic.id);
    await audit(c, published ? 'published' : 'unpublished', me(c));
    return c.redirect(`/app/clinic?m=${published ? 'published' : 'hidden'}`, 303);
  });
  const which = (c: Context<Env>) => choice({ which: c.req.param('which') }, 'which', ['logo', 'cover'] as const);
  app.post('/app/clinic/image/:which', async (c) => {
    const clinic = await own(c);
    if (Number(c.req.header('content-length') ?? 0) > 4 * 1024 * 1024) throw new Problem('Görsel en fazla 3 MB olabilir.', 413);
    await saveImage(c.env, clinic, which(c), (await c.req.parseBody()).file ?? '');
    return c.redirect('/app/clinic?m=saved', 303);
  });
  app.post('/app/clinic/image/:which/remove', async (c) => {
    await saveImage(c.env, await own(c), which(c), null);
    return c.redirect('/app/clinic?m=removed', 303);
  });

  app.get('/app/:kind', async (c) => {
    const { key, kind } = kindOf(c);
    if (kind.group === 'request') return c.redirect('/app', 303);
    const clinic = await mine(c.env, me(c));
    if (!clinic) return c.redirect('/app/clinic', 303);
    const query = (c.req.query('q') ?? '').trim().slice(0, 60);
    const items = await list(c.env, clinic.id, key, query);
    return c.html(
      <Shell c={c} title={kind.title} here={here(key)} aside={<a class="btn" href={`/app/${key}/new`}>{kind.one} ekle</a>}>
        {kind.group === 'site' && <SiteTabs at={key} />}
        <p class="aside intro">{kind.intro}</p>
        {kind.group === 'patient' && <form class="inline search" role="search"><Field label="Hasta ya da sahibi" name="q" type="search" maxlength={60} value={query} /><button class="btn second">Ara</button></form>}
        {items.length ? <ul class="list">{items.map((saved) => (
          <li><div><strong><a href={`/app/${key}/${saved.id}`}>{kind.name(saved.data)}</a></strong><small>{kind.line(saved.data)}</small></div>{kind.page && <small>{date(saved.updated_at)}</small>}</li>
        ))}</ul> : <Empty title={query ? 'Bu aramaya uyan kayıt yok' : 'Henüz kayıt yok'} />}
        {items.length === 100 && <p class="aside">Son 100 kayıt gösteriliyor. Eskiler için ara.</p>}
      </Shell>,
    );
  });
  app.post('/app/:kind', async (c) => {
    const clinic = await own(c);
    const { key, kind } = kindOf(c);
    if (kind.group === 'request') throw new Problem('Bu bölüme elle kayıt eklenemez.');
    const id = await add(c.env, clinic.id, key, parse(kind.fields, await c.req.parseBody()));
    return c.redirect(kind.page ? `/app/${key}/${id}?m=added` : `/app/${key}?m=added`, 303);
  });
  app.get('/app/:kind/new', async (c) => {
    const { key, kind } = kindOf(c);
    if (kind.group === 'request') throw new Problem('Bu bölüme elle kayıt eklenemez.');
    await own(c);
    return c.html(
      <Shell c={c} title={`${kind.one} ekle`} here={here(key)}>
        <form method="post" action={`/app/${key}`} class="stack wide-form"><Fields fields={kind.fields} /><button class="btn">Kaydet</button></form>
      </Shell>,
    );
  });
  app.get('/app/:kind/:id', async (c) => {
    const { clinic, key, kind, saved } = await record(c);
    if (kind.group === 'request') return c.redirect('/app', 303);
    const base = `/app/${key}/${saved.id}`;
    return c.html(
      <Shell c={c} title={kind.name(saved.data)} here={here(key)}>
        {kind.page && (
          <section class="share">
            <Qr value={ORIGIN + publicPath(clinic, saved)} label={`${kind.name(saved.data)} sayfasının karekodu`} size={150} />
            <div>
              <h2>Hasta sahibinin sayfası</h2>
              <p>Bu bağlantıyı bilen herkes sayfayı açar. Sahibinin adı ve telefonu sayfada görünmez.{!clinic.published && ' Siten yayında olmadığı için sayfa şimdilik yalnız sana açık.'}</p>
              <p class="row"><a href={publicPath(clinic, saved)}>Sayfayı aç</a><Copy value={ORIGIN + publicPath(clinic, saved)} label="Bağlantıyı kopyala" />{saved.data.phone && <a href={chat(saved.data.phone, share(clinic, saved))} rel="noopener">WhatsApp ile gönder</a>}</p>
              <form method="post" action={`${base}/relink`} data-confirm="Eski bağlantı ve karekod hemen kapanacak. Yeni bağlantı üretilsin mi?"><button class="link">Yeni gizli bağlantı üret</button></form>
            </div>
          </section>
        )}
        <form method="post" action={base} class="stack wide-form"><Fields fields={kind.fields} data={saved.data} /><button class="btn">Kaydet</button></form>
        <section class="panel spaced"><Remove action={`${base}/remove`} what={`${kind.name(saved.data)} kaydı`} label="Kaydı sil" /></section>
      </Shell>,
    );
  });
  app.post('/app/:kind/:id', async (c) => {
    const { key, kind, saved } = await record(c);
    if (kind.group === 'request') throw new Problem('Gelen talep değiştirilemez.');
    await run(c.env.DB, 'UPDATE records SET data = ?, updated_at = ? WHERE id = ?', JSON.stringify(parse(kind.fields, await c.req.parseBody())), now(), saved.id);
    return c.redirect(kind.page ? `/app/${key}/${saved.id}?m=saved` : `/app/${key}?m=saved`, 303);
  });
  app.post('/app/:kind/:id/state', async (c) => {
    const { kind, saved } = await record(c);
    if (kind.group !== 'request') throw new Problem('Bu kaydın durumu yok.');
    const state = choice(await c.req.parseBody(), 'state', Object.keys(STATES));
    await run(c.env.DB, 'UPDATE records SET state = ?, updated_at = ? WHERE id = ?', state, now(), saved.id);
    return c.redirect('/app?m=saved', 303);
  });
  app.post('/app/:kind/:id/relink', async (c) => {
    const { key, kind, saved } = await record(c);
    if (!kind.page) throw new Problem('Bu kaydın bağlantısı yok.');
    await run(c.env.DB, 'UPDATE records SET token = ? WHERE id = ?', randomId(32), saved.id);
    return c.redirect(`/app/${key}/${saved.id}?m=relinked`, 303);
  });
  app.post('/app/:kind/:id/remove', async (c) => {
    const { key, kind, saved } = await record(c);
    await run(c.env.DB, 'DELETE FROM records WHERE id = ?', saved.id);
    return c.redirect(kind.group === 'request' ? '/app?m=removed' : `/app/${key}?m=removed`, 303);
  });
}
