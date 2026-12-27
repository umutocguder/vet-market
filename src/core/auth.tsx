// Created by 11Hopem
import type { Context, Hono, MiddlewareHandler } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { FC } from 'hono/jsx';
import { forget } from '../clinic/store.ts';
import { allow, all, blocked, checkHuman, clearLimit, one, run } from './db.ts';
import { Copy, Field, Human, Plain, Shell } from './layout.tsx';
import type { Env, User } from './types.ts';
import { checkPassword, hashPassword, log, now, Problem, randomId, sha256, sign, text, type Form } from './util.ts';

const COOKIE = '__Host-session';
const IDLE = 3600;
const LOCK = 900;
const TRIES = 5;

export const ip = (c: Context<Env>) => c.req.header('cf-connecting-ip') ?? 'local';
/** Daily hash, so an address cannot be followed from one day to the next. */
export const visitor = async (c: Context<Env>) => (await sign(c.env.SECRET, `visitor:${Math.floor(now() / 86400)}:${ip(c)}`)).slice(0, 24);

export async function audit(c: Context<Env>, event: string, userId: string | null = null) {
  log(event, { userId });
  await run(c.env.DB, 'INSERT INTO audit (at, event, user_id, visitor) VALUES (?, ?, ?, ?)', now(), event, userId, await visitor(c));
}

async function open(c: Context<Env>, userId: string) {
  const token = randomId(40);
  await run(c.env.DB, 'INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)', await sha256(token), userId, now() + IDLE);
  setCookie(c, COOKIE, token, { path: '/', httpOnly: true, secure: true, sameSite: 'Strict', maxAge: IDLE });
}

export const session: MiddlewareHandler<Env> = async (c, next) => {
  c.set('user', null);
  const token = getCookie(c, COOKIE);
  if (token) {
    const id = await sha256(token);
    const row = await one<User & { expires_at: number }>(c.env.DB, 'SELECT u.id, u.email, s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > ?', id, now());
    if (row) {
      c.set('user', { id: row.id, email: row.email });
      if (row.expires_at - now() < IDLE / 2) {
        await run(c.env.DB, 'UPDATE sessions SET expires_at = ? WHERE id = ?', now() + IDLE, id);
        setCookie(c, COOKIE, token, { path: '/', httpOnly: true, secure: true, sameSite: 'Strict', maxAge: IDLE });
      }
    }
  }
  await next();
};

export const member: MiddlewareHandler<Env> = async (c, next) => {
  if (!c.get('user')) return c.redirect('/login', 303);
  c.header('cache-control', 'no-store');
  await next();
};
export const me = (c: Context<Env>) => c.get('user')!.id;

const mail = (form: Form) => {
  const email = text(form, 'email', 'E-posta', 200).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Problem('E-posta adresi geçerli görünmüyor.');
  return email;
};
const password = (form: Form, key = 'password') => {
  const value = String(form[key] ?? '');
  if (value.length < 10) throw new Problem('Parola en az 10 karakter olmalı.');
  if (value.length > 200) throw new Problem('Parola en fazla 200 karakter olabilir.');
  return value;
};
const newCode = () => randomId(20).replace(/(.{5})(?=.)/g, '$1-');
const plainCode = (code: string) => code.toLowerCase().replace(/[^a-z0-9]/g, '');

const Entry: FC<{ c: Context<Env>; kind: 'login' | 'signup' | 'reset'; problem?: string; email?: string }> = ({ c, kind, problem, email }) => {
  const heading = { login: 'Giriş yap', signup: 'Hesap aç', reset: 'Parolanı yenile' }[kind];
  return (
    <Plain title={heading} hidden>
      <h1>{heading}</h1>
      {kind === 'signup' && <p>Beta süresince ücretsiz. Kart istemiyoruz.</p>}
      {kind === 'reset' && <p>Hesabını açarken verdiğimiz kurtarma koduyla yeni bir parola belirle.</p>}
      {problem && <p class="problem" role="alert">{problem}</p>}
      <form method="post" class="stack">
        <Field label="E-posta" name="email" type="email" autocomplete="username" required value={email} />
        {kind === 'reset' && <Field label="Kurtarma kodu" name="code" autocomplete="off" required />}
        <Field label={kind === 'reset' ? 'Yeni parola' : 'Parola'} name="password" type="password" required minlength={kind === 'login' ? 1 : 10} autocomplete={kind === 'login' ? 'current-password' : 'new-password'} hint={kind === 'login' ? undefined : 'En az 10 karakter.'} />
        {kind === 'signup' && <label class="check"><input type="checkbox" name="terms" required /> <span><a href="/terms" target="_blank">Kullanım koşullarını</a> kabul ediyorum, <a href="/data-protection" target="_blank">aydınlatma metnini</a> okudum.</span></label>}
        <Human c={c} />
        <button class="btn">{heading}</button>
      </form>
      <p class="aside">
        {kind === 'login' ? <><a href="/signup">Hesap aç</a> · <a href="/reset">Parolamı unuttum</a></> : <a href="/login">Zaten hesabım var</a>}
      </p>
    </Plain>
  );
};

const Code: FC<{ c: Context<Env>; code: string }> = ({ c, code }) => (
  <Plain title="Kurtarma kodun" hidden>
    <h1>Kurtarma kodunu sakla</h1>
    <p>Parolanı unutursan hesabına yalnız bu kodla dönebilirsin. Kodu bir daha göstermeyeceğiz.</p>
    <p class="code"><code>{code}</code><Copy value={code} /></p>
    <a class="btn" href="/app?m=welcome">Sakladım, devam et</a>
  </Plain>
);

export function accountRoutes(app: Hono<Env>) {
  app.use('/login', noStore).use('/signup', noStore).use('/reset', noStore);
  for (const kind of ['login', 'signup', 'reset'] as const) app.get(`/${kind}`, (c) => (c.get('user') ? c.redirect('/app', 303) : c.html(<Entry c={c} kind={kind} />)));

  const guarded = (kind: 'login' | 'signup' | 'reset', work: (c: Context<Env>, form: Form) => Promise<Response>) => app.post(`/${kind}`, async (c) => {
    const form = await c.req.parseBody();
    try {
      await checkHuman(c.env, form);
      return await work(c, form);
    } catch (error) {
      if (!(error instanceof Problem)) throw error;
      return c.html(<Entry c={c} kind={kind} problem={error.message} email={String(form.email ?? '').slice(0, 200)} />, error.status);
    }
  });
  /** Five wrong tries lock both the address and the account for 15 minutes. */
  const attempt = async (c: Context<Env>, email: string, check: () => Promise<boolean>, wrong: string) => {
    const keys = [`login:ip:${ip(c)}`, `login:account:${email}`];
    for (const key of keys) {
      if (await blocked(c.env, key, TRIES)) {
        await audit(c, 'login_locked');
        throw new Problem('Çok fazla hatalı deneme oldu. 15 dakika sonra tekrar dene.', 429);
      }
    }
    if (!(await check())) {
      for (const key of keys) await allow(c.env, key, TRIES, LOCK);
      await audit(c, 'login_failed');
      throw new Problem(wrong, 401);
    }
    await clearLimit(c.env, keys[1]);
  };

  guarded('login', async (c, form) => {
    const email = mail(form);
    const row = await one<{ id: string; password: string }>(c.env.DB, 'SELECT id, password FROM users WHERE email = ?', email);
    await attempt(c, email, async () => (await checkPassword(String(form.password ?? '').slice(0, 200), row?.password ?? 'none$none')) && !!row, 'E-posta ya da parola hatalı.');
    await open(c, row!.id);
    await audit(c, 'login', row!.id);
    return c.redirect('/app', 303);
  });

  guarded('signup', async (c, form) => {
    const email = mail(form);
    const secret = password(form);
    if (!form.terms) throw new Problem('Devam etmek için koşulları kabul etmelisin.');
    if (!(await allow(c.env, `signup:${ip(c)}`, 5, 3600))) throw new Problem('Kısa sürede çok fazla hesap açıldı. Bir saat sonra tekrar dene.', 429);
    const id = randomId();
    const code = newCode();
    const added = await run(c.env.DB, 'INSERT INTO users (id, email, password, recovery, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (email) DO NOTHING', id, email, await hashPassword(secret), await sign(c.env.SECRET, `recovery:${plainCode(code)}`), now());
    if (!added.meta.changes) throw new Problem('Bu e-posta ile hesap açılamadı. Hesabın varsa giriş yap.');
    await open(c, id);
    await audit(c, 'signup', id);
    return c.html(<Code c={c} code={code} />);
  });

  guarded('reset', async (c, form) => {
    const email = mail(form);
    const secret = password(form);
    const row = await one<{ id: string; recovery: string }>(c.env.DB, 'SELECT id, recovery FROM users WHERE email = ?', email);
    const given = await sign(c.env.SECRET, `recovery:${plainCode(String(form.code ?? ''))}`);
    await attempt(c, email, async () => row?.recovery === given, 'E-posta ya da kurtarma kodu hatalı.');
    const code = newCode();
    await c.env.DB.batch([
      c.env.DB.prepare('UPDATE users SET password = ?, recovery = ? WHERE id = ?').bind(await hashPassword(secret), await sign(c.env.SECRET, `recovery:${plainCode(code)}`), row!.id),
      c.env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(row!.id),
    ]);
    await open(c, row!.id);
    await audit(c, 'password_reset', row!.id);
    return c.html(<Code c={c} code={code} />);
  });

  app.use('/account', member).use('/account/*', member);
  const Account: FC<{ c: Context<Env>; problem?: string }> = ({ c, problem }) => (
    <Shell c={c} title="Hesap" here="/account" aside={<form method="post" action="/logout"><button class="btn second">Çıkış yap</button></form>}>
      {problem && <p class="problem" role="alert">{problem}</p>}
      <section class="panel"><h2>Giriş bilgileri</h2><p>{c.get('user')!.email}</p>
        <form method="post" action="/account/password" class="stack">
          <Field label="Şimdiki parola" name="current" type="password" autocomplete="current-password" required />
          <Field label="Yeni parola" name="password" type="password" autocomplete="new-password" minlength={10} required hint="En az 10 karakter. Diğer cihazlardaki oturumlar kapanır." />
          <button class="btn second">Parolayı değiştir</button>
        </form>
      </section>
      <section class="panel"><h2>Verilerin</h2><p>Kliniğinin bütün kayıtlarını tek dosyada indir.</p><a class="btn second" href="/account/export">JSON olarak indir</a></section>
      <section class="panel"><h2>Hesabı sil</h2><p>Hesabın, siten ve bütün hasta kayıtların silinir, hastalara verdiğin bağlantılar kapanır. Yedeklerden en geç 14 gün içinde çıkar.</p>
        <form method="post" action="/account/delete" class="stack" data-confirm="Hesabın ve bütün kayıtların silinsin mi? Bu işlem geri alınamaz.">
          <Field label="Parola" name="current" type="password" autocomplete="current-password" required />
          <button class="btn danger">Hesabımı sil</button>
        </form>
      </section>
    </Shell>
  );
  app.get('/account', (c) => c.html(<Account c={c} />));
  app.post('/logout', async (c) => {
    const token = getCookie(c, COOKIE);
    if (token) await run(c.env.DB, 'DELETE FROM sessions WHERE id = ?', await sha256(token));
    deleteCookie(c, COOKIE, { path: '/', secure: true });
    return c.redirect('/', 303);
  });
  const confirmed = async (c: Context<Env>, form: Form) => {
    const user = c.get('user')!;
    await attempt(c, user.email, async () => {
      const row = await one<{ password: string }>(c.env.DB, 'SELECT password FROM users WHERE id = ?', user.id);
      return checkPassword(String(form.current ?? '').slice(0, 200), row!.password);
    }, 'Parola hatalı.');
  };
  const sensitive = (path: string, work: (c: Context<Env>, form: Form) => Promise<Response>) => app.post(path, async (c) => {
    const form = await c.req.parseBody();
    try {
      await confirmed(c, form);
      return await work(c, form);
    } catch (error) {
      if (!(error instanceof Problem)) throw error;
      return c.html(<Account c={c} problem={error.message} />, error.status);
    }
  });
  sensitive('/account/password', async (c, form) => {
    const hash = await hashPassword(password(form));
    await c.env.DB.batch([
      c.env.DB.prepare('UPDATE users SET password = ? WHERE id = ?').bind(hash, me(c)),
      c.env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(me(c)),
    ]);
    await open(c, me(c));
    await audit(c, 'password_changed', me(c));
    return c.redirect('/account?m=password', 303);
  });
  sensitive('/account/delete', async (c) => {
    await forget(c.env, me(c));
    await audit(c, 'account_deleted');
    await run(c.env.DB, 'DELETE FROM users WHERE id = ?', me(c));
    deleteCookie(c, COOKIE, { path: '/', secure: true });
    return c.redirect('/', 303);
  });
  app.get('/account/export', async (c) => {
    const clinics = await all<{ id: string; data: string }>(c.env.DB, 'SELECT * FROM clinics WHERE user_id = ?', me(c));
    const records = await all<{ data: string }>(c.env.DB, 'SELECT r.* FROM records r JOIN clinics k ON k.id = r.clinic_id WHERE k.user_id = ? ORDER BY r.kind, r.created_at', me(c));
    const open = <T extends { data: string }>(rows: T[]) => rows.map((row) => ({ ...row, data: JSON.parse(row.data) }));
    const data = { email: c.get('user')!.email, clinics: open(clinics), records: open(records) };
    await audit(c, 'exported', me(c));
    return c.body(JSON.stringify(data, null, 2), 200, { 'content-type': 'application/json; charset=utf-8', 'content-disposition': 'attachment; filename="11clinics-data.json"' });
  });
}

const noStore: MiddlewareHandler<Env> = async (c, next) => { c.header('cache-control', 'no-store'); await next(); };
