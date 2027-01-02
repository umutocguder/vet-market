// Created by 11Hopem
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { app, browser, environment, open, run } from './client.mjs';

const root = new URL('../', import.meta.url);

test('public pages answer with their headers and brand files', async () => {
  const visitor = browser(environment());
  const landing = await visitor.get('/');
  assert.ok(landing.text.startsWith('<!DOCTYPE html><html'), 'no quirks mode');
  const title = landing.text.match(/<title>([^<]+)</)[1];
  const description = landing.text.match(/name="description" content="([^"]+)"/)[1];
  assert.ok(title.length <= 65 && description.length >= 110 && description.length <= 165, `${title.length} ${description.length}`);
  for (const path of ['/', '/demo', '/demo/guide', '/demo/appointment', '/demo/refill', '/demo/privacy', '/demo/passport/sample', '/demo/lab/sample', '/demo/stay/sample', '/data-protection', '/privacy', '/terms', '/login', '/signup', '/reset']) {
    const page = await visitor.get(path);
    assert.equal(page.status, 200, path);
    assert.match(page.headers.get('content-security-policy'), /default-src 'none'; script-src 'self'/);
    assert.match(page.headers.get('strict-transport-security'), /max-age=31536000/);
    assert.match(page.headers.get('cache-control'), /no-transform/);
    assert.equal(page.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(page.headers.get('set-cookie'), null, 'the privacy page says visitors get no cookies');
    assert.ok(!/undefined|\[object|NaN/.test(page.text), path);
    for (const [, href] of page.text.matchAll(/href="(\/[^"#?]*)/g)) if (!/\.\w+$|^\/app|^\/account/.test(href)) assert.equal((await visitor.get(href)).status, 200, `${path} links ${href}`);
  }
  assert.equal((await visitor.get('/no-such-clinic')).status, 404);
  assert.match((await visitor.get('/robots.txt')).text, /Disallow: \/app/);
  for (const file of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png', 'app.css', 'js/ui.js', 'js/tools.js']) assert.ok(existsSync(new URL(`public/${file}`, root)), file);
});

test('every class used in a page has a style', () => {
  const css = readFileSync(new URL('public/app.css', root), 'utf8');
  const source = ['clinic/panel', 'clinic/site', 'clinic/tools', 'core/layout', 'core/auth', 'core/legal', 'landing'].map((name) => readFileSync(new URL(`src/${name}.tsx`, root), 'utf8')).join('');
  const missing = new Set([...source.matchAll(/ (?:class|body)="([^"]+)"/g)].flatMap(([, names]) => names.split(' ')).filter((name) => !new RegExp(`\\.${name}(?![\\w-])`).test(css)));
  assert.deepEqual([...missing], []);
  assert.equal(css.split('{').length, css.split('}').length);
  assert.doesNotMatch(css, /:focus-visible[^{}]*\{[^}]*display: none/, 'a focused button stays visible');
});

test('sign up, sign out, sign in, change and reset the password', async () => {
  const env = environment();
  const owner = browser(env);
  assert.equal((await owner.get('/app')).location, '/login');
  const code = await owner.signup();
  assert.match(code, /^([a-z0-9]{5}-){3}[a-z0-9]{5}$/);
  assert.equal((await owner.get('/app/clinic')).status, 200);
  const user = env.DB.raw.prepare('SELECT * FROM users').get();
  assert.ok(!JSON.stringify(user).includes('correct horse') && !JSON.stringify(user).includes(code));

  await owner.post('/logout');
  assert.equal((await owner.get('/app')).status, 303);
  const good = await owner.post('/login', { email: 'OWNER@example.com', password: 'correct horse', human: await owner.human('/login') });
  assert.equal(good.location, '/app');

  const other = browser(env, '10.0.0.2');
  await other.post('/login', { email: 'owner@example.com', password: 'correct horse', human: await other.human('/login') });
  assert.equal((await owner.post('/account/password', { current: 'wrong', password: 'another secret' })).status, 401);
  assert.equal((await owner.post('/account/password', { current: 'correct horse', password: 'another secret' })).location, '/account?m=password');
  assert.equal((await owner.get('/app/clinic')).status, 200);
  assert.equal((await other.get('/app')).status, 303, 'other sessions close');

  const reset = await other.post('/reset', { email: 'owner@example.com', code: code.toUpperCase(), password: 'third secret!', human: await other.human('/reset') });
  assert.equal(reset.status, 200);
  assert.notEqual(reset.text.match(/<code>([^<]+)</)[1], code);
  assert.equal((await owner.get('/app')).status, 303);
});

test('five wrong passwords lock the account and the address for 15 minutes', async () => {
  const env = environment();
  await browser(env).signup();
  const thief = browser(env, '10.0.0.9');
  const attempt = async (who, password, email = 'owner@example.com') => (await who.post('/login', { email, password, human: await who.human('/login') })).status;
  for (let i = 0; i < 5; i++) assert.equal(await attempt(thief, 'nope'), 401);
  assert.equal(await attempt(thief, 'correct horse'), 429);
  assert.equal(await attempt(browser(env, '10.0.0.10'), 'correct horse'), 429, 'the account is locked from everywhere');
  assert.equal(await attempt(thief, 'x', 'someone@example.com'), 429, 'the address is locked for every account');
  env.DB.raw.exec('UPDATE limits SET resets_at = 1');
  assert.equal(await attempt(thief, 'correct horse'), 303);
});

test('forms refuse other origins, robots and reused puzzles', async () => {
  const env = environment();
  const visitor = browser(env);
  const fields = { email: 'a@example.com', password: 'correct horse', terms: 'on' };
  assert.equal((await visitor.post('/signup', fields, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await visitor.post('/signup', fields)).status, 403);
  assert.equal((await visitor.post('/signup', { ...fields, website: 'spam', human: await visitor.human('/signup') })).status, 403);
  const human = await visitor.human('/signup');
  assert.equal((await visitor.post('/signup', { ...fields, human })).status, 200);
  assert.equal((await browser(env).post('/signup', { ...fields, email: 'b@example.com', human })).status, 403);
});

test('an account can be exported and deleted with everything in it', async () => {
  const env = environment();
  const owner = browser(env);
  await owner.signup();
  await open(owner, 'shop');
  await owner.post('/app/passports', { pet: 'Mia', species: 'cat' });
  const data = JSON.parse((await owner.get('/account/export')).text);
  assert.equal(data.clinics[0].slug, 'shop');
  assert.equal(data.records[0].data.pet, 'Mia');
  assert.ok(!('password' in data));
  assert.equal((await owner.post('/account/delete', { current: 'wrong' })).status, 401);
  assert.equal((await owner.post('/account/delete', { current: 'correct horse' })).location, '/');
  assert.equal(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM records').get().n, 0);
  for (const { name } of env.DB.raw.prepare("SELECT m.name FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type = 'table' AND p.name = 'user_id' AND m.name != 'audit'").all()) assert.equal(env.DB.raw.prepare(`SELECT COUNT(*) AS n FROM ${name}`).get().n, 0, name);
});

test('the nightly backup keeps 14 days and restores', async () => {
  const env = environment();
  const owner = browser(env);
  await owner.signup();
  await open(owner, 'shop');
  await owner.post('/app/passports', { pet: "Mia's", species: 'cat' });
  const midnight = Math.floor(Date.now() / 86400000) * 86400;
  await env.FILES.put('backups/2020-01-01.json', '{}');
  await run(env, midnight + 23 * 60);
  const keys = [...env.FILES.files.keys()];
  assert.deepEqual(keys, [`backups/${new Date(midnight * 1000).toISOString().slice(0, 10)}.json`]);
  const { restoreSql } = await import('../scripts/restore.mjs');
  const copy = environment();
  copy.DB.raw.exec(`BEGIN; ${restoreSql(JSON.parse(env.FILES.files.get(keys[0]).body))} COMMIT;`);
  for (const table of ['users', 'clinics', 'records']) assert.deepEqual(copy.DB.raw.prepare(`SELECT * FROM ${table}`).all(), env.DB.raw.prepare(`SELECT * FROM ${table}`).all());
});

test('plain http goes to https', async () => {
  const env = environment();
  const answer = await app.fetch(new Request('http://clinics.11hopem.com/login?a=1', { redirect: 'manual' }), env, {});
  assert.deepEqual([answer.status, answer.headers.get('location')], [308, 'https://clinics.11hopem.com/login?a=1']);
});

test('the closed preview shows the sample and needs no database', async () => {
  const get = (path, init) => app.fetch(new Request(`https://11clinics.11hopem.com${path}`, { redirect: 'manual', ...init }), { PREVIEW: '1', SECRET: 'preview' }, {});
  for (const path of ['/', '/demo', '/demo/appointment', '/demo/refill', '/demo/privacy', '/demo/passport/sample', '/demo/lab/sample', '/demo/stay/sample']) {
    const page = await get(path);
    assert.equal(page.status, 200, path);
    assert.match(page.headers.get('x-robots-tag'), /noindex/);
  }
  const landing = (await (await get('/')).text()).split('site-foot')[0];
  assert.match(landing, /kayıt henüz açık değil/);
  assert.doesNotMatch(landing, /\/signup/, 'the closed preview offers no account');
  for (const path of ['/signup', '/login', '/reset', '/app', '/app/clinic', '/account']) assert.match(await (await get(path)).text(), /Kayıt henüz açık değil/, path);
  assert.match(await (await get('/demo/guide')).text(), /Rehber henüz açık değil/);
  assert.equal((await get('/some-clinic')).status, 404);
  assert.equal((await get('/privacy')).headers.get('location'), 'https://www.11hopem.com/legal/privacy-policy.html');
  const sent = await get('/signup', { method: 'POST', body: 'email=a@example.com', headers: { origin: 'https://11clinics.11hopem.com', 'content-type': 'application/x-www-form-urlencoded' } });
  assert.match(await sent.text(), /Kayıt henüz açık değil/);
});
