// Created by 11Hopem
import type { Context } from 'hono';
import { raw } from 'hono/html';
import type { Child, FC } from 'hono/jsx';
import { newPuzzle } from './db.ts';
import type { Env } from './types.ts';

declare const BUILD: string | undefined;
export const VERSION = typeof BUILD === 'string' ? BUILD : 'dev';
export const NAME = '11Clinics';
export const ORIGIN = 'https://clinics.11hopem.com';
export const DESCRIPTION = 'Veteriner klinikleri için web sitesi ve hasta paneli. Randevu talepleri, dijital sağlık karnesi, tahlil ve yatan hasta sayfaları tek yerde.';

/** The ground of the head and the foot, and where the gradient starts. */
const INK = '#120b26';
const PAW = '<path d="M52 122C76 122 98 158 90 178C82 198 66 186 52 186C38 186 22 198 14 178C6 158 28 122 52 122Z"/><ellipse cx="12" cy="118" rx="12" ry="17"/><ellipse cx="36" cy="84" rx="13" ry="19"/><ellipse cx="68" cy="84" rx="13" ry="19"/><ellipse cx="92" cy="118" rx="12" ry="17"/>';

/** The first 1 stays, the second 1 becomes a paw. */
export const Mark: FC<{ ground?: 'dark' | 'light'; height?: number; class?: string }> = ({ ground = 'dark', height = 26, ...rest }) => {
  const [stem, second] = ground === 'dark' ? ['#fff', '#b9b3d0'] : ['#2b2147', '#6f6695'];
  return (
    <svg class={rest.class ?? 'mark'} viewBox="0 48 158 160" width={(158 * height) / 160} height={height} aria-hidden="true">
      <path d="M0 48h38v160H0Z" fill={stem} />
      <path class="second" d="M54 48h38v160H54Z" fill={second} />
      <g transform="translate(54 0)"><g class="shape" fill={second} dangerouslySetInnerHTML={{ __html: PAW }} /></g>
    </svg>
  );
};

const Brand: FC<{ href?: string }> = ({ href = '/' }) => <a class="brand" href={href}><Mark /><span>{NAME}</span></a>;
const Signature: FC<{ ground: 'dark' | 'light' }> = ({ ground }) => <a class="signature" href="https://11hopem.com" rel="noopener">Created by <img data-signature src={`/11hopem-on-${ground}.svg`} alt="11Hopem" width="116" height="24" /></a>;

interface DocumentProps { title: string; description?: string; path?: string; hidden?: boolean; scripts?: string[]; body?: string; color?: string; site?: string; image?: string; structured?: object; children?: Child }

export const Document: FC<DocumentProps> = ({ title, description, path, hidden, scripts = [], body, color, site = NAME, image = '/og-image.png', structured, children }) => (
  <>
  {raw('<!DOCTYPE html>')}
  <html lang="tr">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={hidden ? 'noindex, nofollow' : 'index, follow'} />
      <meta name="author" content="11Hopem" />
      <meta name="theme-color" content={color ?? INK} />
      {path !== undefined && !hidden && (
        <>
          <link rel="canonical" href={ORIGIN + path} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={site} />
          <meta property="og:locale" content="tr_TR" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={ORIGIN + path} />
          <meta property="og:image" content={ORIGIN + image} />
          <meta name="twitter:card" content="summary_large_image" />
        </>
      )}
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="icon" href="/favicon.ico" sizes="32x32" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin="" />
      <link rel="stylesheet" href={`/app.css?v=${VERSION}`} />
      {structured && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />}
      <script type="module" src={`/js/ui.js?v=${VERSION}`} />
      {scripts.map((name) => <script type="module" src={`/js/${name}.js?v=${VERSION}`} />)}
    </head>
    <body class={body} style={color && `--accent:${color}`}>
      <a class="skip" href="#main">İçeriğe geç</a>
      {children}
    </body>
  </html>
  </>
);

export const LEGAL: [string, string][] = [['/data-protection', 'KVKK aydınlatma metni'], ['/privacy', 'Gizlilik'], ['/terms', 'Kullanım koşulları']];
export const SUPPORT = 'https://wa.me/905074902605';

export const Footer: FC = () => (
  <footer class="site-foot">
    <div class="wrap foot-grid">
      <div><Brand /><p>{DESCRIPTION}</p></div>
      <nav aria-label="Yasal"><h2>Yasal</h2><ul>{LEGAL.map(([href, label]) => <li><a href={href}>{label}</a></li>)}</ul></nav>
      <nav aria-label="Ürün"><h2>Ürün</h2><ul><li><a href="/demo">Örnek klinik</a></li><li><a href="/login">Giriş yap</a></li><li><a href={SUPPORT} rel="noopener">İletişim (WhatsApp)</a></li></ul></nav>
    </div>
    <div class="wrap foot-end"><Signature ground="dark" /><span>© {new Date().getFullYear()} 11Hopem</span></div>
  </footer>
);

export const SiteHead: FC<{ signedIn?: boolean; plain?: boolean; preview?: boolean }> = ({ signedIn, plain, preview }) => (
  <header class="site-head"><div class="wrap">
    <Brand />
    {!plain && <nav aria-label="Hesap">{signedIn ? <a class="btn small quiet" href="/app">Panele git</a> : preview ? <a class="btn small quiet" href="/demo">Örnek klinik</a> : <><a href="/login">Giriş yap</a><a class="btn small quiet" href="/signup">Ücretsiz başla</a></>}</nav>}
  </div></header>
);

const NOTICES: Record<string, string> = {
  saved: 'Kaydedildi.', added: 'Eklendi.', removed: 'Silindi.', password: 'Parola değişti. Diğer cihazlardaki oturumlar kapandı.', welcome: 'Hesabın hazır. Şimdi kliniğini tanıt.',
  relinked: 'Yeni bağlantı hazır, eskisi artık açılmıyor.', published: 'Siten yayında.', hidden: 'Siten yayından kalktı.',
};
const NAV: [string, string][] = [['/app', 'Talepler'], ['/app/passports', 'Karneler'], ['/app/labs', 'Tahliller'], ['/app/stays', 'Yatanlar'], ['/app/clinic', 'Site']];

export const Shell: FC<{ c: Context<Env>; title: string; here?: string; aside?: Child; children?: Child }> = ({ c, title, here, aside, children }) => {
  const notice = NOTICES[c.req.query('m') ?? ''];
  return (
    <Document title={`${title} · ${NAME}`} hidden body="app">
      <header class="app-head">
        <div class="wrap">
          <Brand href="/app" />
          <nav aria-label="Bölümler">{NAV.map(([href, label]) => <a href={href} aria-current={href === here ? 'page' : undefined}>{label}</a>)}</nav>
          <a class="account" href="/account" aria-current={here === '/account' ? 'page' : undefined}>Hesap</a>
        </div>
      </header>
      <main id="main" class="wrap">
        {notice && <p class="notice" role="status">{notice}</p>}
        <div class="title"><h1>{title}</h1>{aside}</div>
        {children}
      </main>
      <footer class="app-foot wrap"><a href="/privacy">Gizlilik</a><a href="/terms">Koşullar</a><Signature ground="light" /></footer>
    </Document>
  );
};

/** Foot of the pages our clinics show to their own visitors. */
export const GuestFoot: FC<{ privacy: string }> = ({ privacy }) => (
  <footer class="guest-foot">
    <a href={privacy}>KVKK aydınlatma metni</a>
    <a href={`${SUPPORT}?text=${encodeURIComponent(`${NAME}: uygunsuz sayfa bildirimi`)}`} rel="noopener">Sayfayı bildir</a>
    <a href="/">{NAME} ile hazırlandı</a>
    <Signature ground="light" />
  </footer>
);

export const Plain: FC<{ title: string; path?: string; description?: string; hidden?: boolean; children?: Child }> = ({ title, children, ...rest }) => (
  <Document title={`${title} | ${NAME}`} body="plain" {...rest}>
    <SiteHead plain />
    <main id="main" class="narrow">{children}</main>
    <Footer />
  </Document>
);

interface FieldProps { label: string; name: string; hint?: string; as?: 'input' | 'textarea' | 'select'; options?: [string, string][]; value?: string | number | null; [key: string]: unknown }
export const Field: FC<FieldProps> = ({ label, name, hint, as = 'input', options, value, ...rest }) => (
  <label class="field">
    <span>{label}</span>
    {as === 'select' ? <select name={name} {...rest}>{options?.map(([key, text]) => <option value={key} selected={String(value ?? '') === key}>{text}</option>)}</select>
      : as === 'textarea' ? <textarea name={name} {...rest}>{value ?? ''}</textarea>
        : <input name={name} value={value ?? undefined} {...rest} />}
    {hint && <small>{hint}</small>}
  </label>
);

/** Hidden fields that keep scripts away from forms anyone may post. */
export const Human: FC<{ c: Context<Env> }> = async ({ c }) => (
  <>
    <input type="hidden" name="human" data-puzzle={await newPuzzle(c.env)} />
    <label class="trap" aria-hidden="true">Website<input name="website" tabindex={-1} autocomplete="off" /></label>
    <noscript><p class="problem">Bu formu göndermek için tarayıcında JavaScript açık olmalı.</p></noscript>
  </>
);

export const Remove: FC<{ action: string; what: string; label?: string }> = ({ action, what, label = 'Sil' }) => (
  <form method="post" action={action} data-confirm={`${what} silinsin mi? Bu işlem geri alınamaz.`}><button class="link danger">{label}</button></form>
);
export const Copy: FC<{ value: string; label?: string }> = ({ value, label = 'Kopyala' }) => <button type="button" class="link" data-copy={value}>{label}</button>;
export const Empty: FC<{ title: string; children?: Child }> = ({ title, children }) => <div class="empty"><h2>{title}</h2>{children}</div>;
