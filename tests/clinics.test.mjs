// Created by 11Hopem
import assert from 'node:assert/strict';
import test from 'node:test';
import { calories, chocolate, travel } from '../public/js/tools.js';
import { browser, CLINIC, environment, open, run } from './client.mjs';

const TOKEN = /\/(passport|lab|stay)\/([a-z0-9]{32})/;
const istanbul = (ms) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 10);
const day = (offset) => istanbul(Date.now() + offset * 86400e3);
const next = (weekday) => { for (let i = 1; ; i++) if (new Date(`${day(i)}T12:00:00Z`).getUTCDay() === weekday) return day(i); };
const count = (env, kind) => env.DB.raw.prepare('SELECT COUNT(*) AS n FROM records WHERE kind = ?').get(kind).n;

async function clinic(env, slug, address, published = true) {
  const owner = browser(env, address);
  await owner.signup(`${slug}@example.com`);
  await open(owner, slug, published);
  return owner;
}
const create = async (owner, kind, fields) => (await owner.post(`/app/${kind}`, fields)).location.match(/\/app\/\w+\/([^?]+)/)[1];
const link = async (owner, kind, id) => (await owner.get(`/app/${kind}/${id}`)).text.match(TOKEN);

const PASSPORT = { pet: 'Mia', species: 'cat', owner: 'Secret Owner', phone: '0532 111 22 33', chip: '900000000000001', 'vaccines.0.name': 'Rabies', 'vaccines.0.date': day(-360), 'vaccines.0.next': day(5) };
const BOOKING = { pet: 'Mia', species: 'cat', service: 'Genel muayene', time: '10:00', owner: 'Ada', phone: '0532 111 22 33', note: '<script>alert(1)</script>' };

test('a clinic site stays closed until its owner publishes it', async () => {
  const env = environment();
  const visitor = browser(env, '10.0.0.8');
  const owner = await clinic(env, 'pawhouse', '10.0.0.1', false);
  for (const path of ['', '/appointment', '/refill', '/guide', '/privacy']) assert.equal((await visitor.get(`/pawhouse${path}`)).status, 404, path);
  const preview = await owner.get('/pawhouse');
  assert.equal(preview.status, 200);
  assert.match(preview.text, /noindex/);
  assert.match(preview.headers.get('cache-control'), /no-store/);
  assert.ok(!(await visitor.get('/sitemap.xml')).text.includes('pawhouse'));

  assert.equal((await owner.post('/app/clinic/publish', { published: '1' })).status, 400, 'the owner has to confirm');
  await owner.post('/app/clinic', { ...CLINIC, slug: 'pawhouse', license: '' });
  assert.equal((await owner.post('/app/clinic/publish', { published: '1', sure: 'on' })).status, 400, 'no licence number, no site');
  await open(owner, 'pawhouse');
  assert.equal((await visitor.get('/pawhouse')).status, 200);
  assert.ok((await visitor.get('/sitemap.xml')).text.includes('/pawhouse<'));
  await owner.post('/app/clinic/publish', { published: '0' });
  assert.equal((await visitor.get('/pawhouse')).status, 404);
});

test('addresses are unique, plain and never one of ours', async () => {
  const env = environment();
  await clinic(env, 'pawhouse', '10.0.0.1');
  const other = browser(env, '10.0.0.2');
  await other.signup('other@example.com');
  for (const slug of ['pawhouse', 'app', 'login', 'demo', '../x']) assert.ok((await other.post('/app/clinic', { ...CLINIC, slug })).status >= 400, slug);
  assert.equal(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM clinics').get().n, 1);
});

test('nothing in the panel opens without signing in', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const id = await create(owner, 'passports', PASSPORT);
  const visitor = browser(env, '10.0.0.8');
  for (const path of ['/app', '/app/clinic', '/app/passports', '/app/passports/new', `/app/passports/${id}`, '/account', '/account/export']) assert.equal((await visitor.get(path)).location, '/login', path);
  for (const path of ['/app/clinic', '/app/clinic/publish', '/app/clinic/image/logo', '/app/clinic/image/logo/remove', '/app/passports', `/app/passports/${id}`, `/app/passports/${id}/remove`, `/app/passports/${id}/relink`, `/app/passports/${id}/state`, '/account/password', '/account/delete']) {
    assert.equal((await visitor.post(path, { pet: 'x', published: '0' })).location, '/login', path);
  }
  assert.equal(count(env, 'passports'), 1);
});

test('one clinic can never read or change the records of another', async () => {
  const env = environment();
  const first = await clinic(env, 'pawhouse', '10.0.0.1');
  const second = await clinic(env, 'vetline', '10.0.0.2');
  const id = await create(first, 'passports', PASSPORT);
  const [, , token] = await link(first, 'passports', id);
  const before = env.DB.raw.prepare('SELECT * FROM records').all();
  assert.equal((await second.get(`/app/passports/${id}`)).status, 404);
  for (const action of ['', '/remove', '/relink', '/state']) assert.equal((await second.post(`/app/passports/${id}${action}`, { ...PASSPORT, state: 'done' })).status, 404, action);
  assert.equal((await first.get(`/app/labs/${id}`)).status, 404, 'the kind has to match');
  assert.deepEqual(env.DB.raw.prepare('SELECT * FROM records').all(), before);
  for (const path of [`/vetline/passport/${token}`, `/pawhouse/lab/${token}`, `/demo/passport/${token}`, `/pawhouse/passport/${id}`, '/pawhouse/passport/sample']) assert.equal((await second.get(path)).status, 404, path);
  assert.ok(!(await second.get('/app/passports?q=Mia')).text.includes(id));
  assert.ok(!(await second.get('/account/export')).text.includes('Secret Owner'));
});

test('a shared page hides the owner, stays out of search and can be closed', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const visitor = browser(env, '10.0.0.8');
  const pages = [['passports', PASSPORT], ['labs', { pet: 'Mia', species: 'cat', test: 'Blood', date: day(-1), owner: 'Secret Owner', phone: '0532 111 22 33', 'results.0.name': 'ALT', 'results.0.value': '150,5', 'results.0.low': '10', 'results.0.high': '100' }], ['stays', { pet: 'Mia', species: 'cat', health: 'stable', admitted: day(-1), owner: 'Secret Owner', phone: '0532 111 22 33', 'log.0.at': `${day(-1)}T10:30`, 'log.0.temp': '38,5', 'log.0.note': 'Ate well' }]];
  for (const [kind, fields] of pages) {
    const id = await create(owner, kind, fields);
    const [path] = await link(owner, kind, id);
    const page = await visitor.get(`/pawhouse${path}`);
    assert.equal(page.status, 200, kind);
    assert.match(page.text, /name="robots" content="noindex/);
    assert.match(page.headers.get('cache-control'), /no-store/);
    assert.equal(page.headers.get('referrer-policy'), 'no-referrer');
    assert.ok(!/Secret Owner|532 ?111|900000000000001/.test(page.text), `${kind} shows private details`);
    if (kind === 'labs') assert.match(page.text, /150,5[\s\S]*Yüksek/);
    if (kind === 'stays') assert.match(page.text, /10:30[\s\S]*Ate well[\s\S]*38,5/);
    await owner.post(`/app/${kind}/${id}/relink`);
    assert.equal((await visitor.get(`/pawhouse${path}`)).status, 404, 'the old link closes');
    const [fresh] = await link(owner, kind, id);
    assert.equal((await visitor.get(`/pawhouse${fresh}`)).status, 200);
    await owner.post(`/app/${kind}/${id}/remove`);
    assert.equal((await visitor.get(`/pawhouse${fresh}`)).status, 404);
  }
});

test('an appointment has to fit the opening hours and services', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const other = await clinic(env, 'vetline', '10.0.0.2');
  const visitor = browser(env, '10.0.0.8');
  const path = '/pawhouse/appointment';
  const ask = async (fields) => visitor.post(path, { ...BOOKING, human: await visitor.human(path), ...fields });
  assert.equal((await visitor.post(path, { ...BOOKING, date: next(1) })).status, 403, 'needs the puzzle');
  for (const fields of [{ date: next(0) }, { date: day(-1) }, { date: day(91) }, { date: next(1), time: '18:00' }, { date: next(1), time: 'x' }, { date: next(1), service: 'Made up' }, { date: next(1), phone: '12' }, { date: '2026-02-31' }]) {
    assert.equal((await ask(fields)).status, 400, JSON.stringify(fields));
  }
  assert.equal(count(env, 'appointments'), 0);
});

test('requests are listed, answered and never run as code', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const other = await clinic(env, 'vetline', '10.0.0.2');
  const visitor = browser(env, '10.0.0.8');
  const sent = await visitor.post('/pawhouse/appointment', { ...BOOKING, date: next(1), passport: 'forged', state: 'done', human: await visitor.human('/pawhouse/appointment') });
  assert.equal(sent.location, '/pawhouse/appointment?sent=1');
  assert.match((await visitor.get(sent.location)).text, /Talebin kliniğe ulaştı/);
  const panel = (await owner.get('/app')).text;
  assert.match(panel, /Ada/);
  assert.ok(panel.includes('&lt;script&gt;') && !panel.includes('<script>alert'));
  assert.ok(!panel.includes('forged'));
  assert.ok(!(await other.get('/app')).text.includes('Ada'));
  const { id } = env.DB.raw.prepare("SELECT id FROM records WHERE kind = 'appointments'").get();
  assert.equal((await owner.post(`/app/appointments/${id}/state`, { state: 'nope' })).status, 400);
  await owner.post(`/app/appointments/${id}/state`, { state: 'refused' });
  assert.ok(!(await owner.get('/app')).text.includes('Ada'));
  assert.match((await owner.get('/app?show=closed')).text, /Ada/);
  assert.equal((await owner.post('/app/appointments', BOOKING)).status, 400, 'requests come from the site only');
  await visitor.post('/pawhouse/refill', { pet: 'Mia', species: 'cat', medicine: 'Diet food', owner: 'Ada', phone: '0532 111 22 33', human: await visitor.human('/pawhouse/refill') });
  assert.match((await owner.get('/app')).text, /Diet food/);
});

test('a found animal is reported to the clinic, not to the finder', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const id = await create(owner, 'passports', PASSPORT);
  const [path] = await link(owner, 'passports', id);
  const visitor = browser(env, '10.0.0.8');
  const page = `/pawhouse${path}`;
  const answer = await visitor.post(`${page}/found`, { pet: 'Forged', passport: 'forged', place: 'Park', owner: 'Finder', phone: '0532 111 22 33', human: await visitor.human(page) });
  assert.equal(answer.location, `${page}?sent=1`);
  const data = JSON.parse(env.DB.raw.prepare("SELECT data FROM records WHERE kind = 'finds'").get().data);
  assert.deepEqual([data.pet, data.passport], ['Mia', id]);
  assert.ok(!(await visitor.get(answer.location)).text.includes('Secret Owner'));
  assert.ok((await owner.get('/app')).text.includes(`/app/passports/${id}`));
});

test('public forms are limited per address and the sample clinic takes none', async () => {
  const env = environment();
  await clinic(env, 'pawhouse', '10.0.0.1');
  const visitor = browser(env, '10.0.0.8');
  const send = async (slug) => (await visitor.post(`/${slug}/appointment`, { ...BOOKING, date: next(1), human: await visitor.human('/pawhouse/appointment') })).status;
  assert.equal(await send('demo'), 400);
  for (let i = 0; i < 10; i++) assert.equal(await send('pawhouse'), 303);
  assert.equal(await send('pawhouse'), 429);
  assert.equal(count(env, 'appointments'), 10);
});

test('vaccines due soon are listed until a newer one is entered', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const id = await create(owner, 'passports', PASSPORT);
  assert.match((await owner.get('/app')).text, /Mia[\s\S]*Rabies/);
  await owner.post(`/app/passports/${id}`, { ...PASSPORT, 'vaccines.1.name': 'Rabies', 'vaccines.1.date': day(0), 'vaccines.1.next': day(365) });
  assert.ok(!(await owner.get('/app')).text.includes('Rabies'));
});

test('site content and search work, hostile text stays text', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const visitor = browser(env, '10.0.0.8');
  await owner.post('/app/services', { name: 'Check-up "><img src=x onerror=alert(1)>', about: 'About', minutes: '30' });
  await owner.post('/app/doctors', { name: 'Dr. Example', role: 'Vet', about: '' });
  await owner.post('/app/packages', { name: 'Puppy', who: '', items: 'One\nTwo' });
  await owner.post('/app/products', { name: 'Food', about: '', price: '1250,50' });
  await owner.post('/app/questions', { question: 'Open?', answer: 'Yes' });
  const page = (await visitor.get('/pawhouse')).text;
  assert.ok(!page.includes('<img src=x'));
  for (const text of ['30 dakika', 'Dr. Example', '<li>Two</li>', '1.250,50', 'Open?']) assert.ok(page.includes(text), text);
  await create(owner, 'passports', PASSPORT);
  assert.match((await owner.get('/app/passports?q=mia')).text, /Secret Owner/);
  assert.ok(!(await owner.get('/app/passports?q=%25')).text.includes('Secret Owner'), 'wildcards are plain text');
  assert.equal((await owner.get('/app/nothing')).status, 404);
  assert.equal((await owner.get('/app/constructor')).status, 404);
});

test('only real pictures are stored and they follow the site', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const visitor = browser(env, '10.0.0.8');
  const upload = (bytes, type) => { const form = new FormData(); form.set('file', new File([bytes], 'x.png', { type })); return owner.post('/app/clinic/image/logo', form); };
  assert.equal((await upload('<svg onload=alert(1)>', 'image/png')).status, 400);
  assert.equal((await upload(new Uint8Array(3 * 1024 * 1024 + 1), 'image/png')).status, 413);
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 0]);
  assert.equal((await upload(png, 'image/png')).status, 303);
  const [path] = (await visitor.get('/pawhouse')).text.match(/\/pawhouse\/media\/[\w.-]+/);
  const picture = await visitor.get(path);
  assert.deepEqual([picture.status, picture.headers.get('content-type'), picture.headers.get('x-content-type-options')], [200, 'image/png', 'nosniff']);
  assert.equal((await visitor.get('/pawhouse/media/backups')).status, 404);
  await owner.post('/app/clinic/publish', { published: '0' });
  assert.equal((await visitor.get(path)).status, 404);
  await owner.post('/account/delete', { current: 'correct horse' });
  assert.deepEqual([...env.FILES.files.keys()], []);
});

test('old requests are deleted after a year, patient records stay', async () => {
  const env = environment();
  const owner = await clinic(env, 'pawhouse', '10.0.0.1');
  const visitor = browser(env, '10.0.0.8');
  await create(owner, 'passports', PASSPORT);
  await visitor.post('/pawhouse/appointment', { ...BOOKING, date: next(1), human: await visitor.human('/pawhouse/appointment') });
  const now = Math.floor(Date.now() / 1000);
  await run(env, now);
  assert.equal(count(env, 'appointments'), 1);
  env.DB.raw.exec(`UPDATE records SET created_at = ${now - 366 * 86400}, updated_at = ${now - 366 * 86400}`);
  await run(env, now);
  assert.deepEqual([count(env, 'appointments'), count(env, 'passports')], [0, 1]);
});

test('the calculators follow their sources', () => {
  assert.equal(chocolate({ weight: 5, grams: 100, type: 'milk' }).level, 'bad');
  assert.equal(chocolate({ weight: 30, grams: 10, type: 'milk' }).level, 'warn');
  assert.match(chocolate({ weight: 5, grams: 20, type: 'cocoa' }).text, /Hemen/);
  assert.equal(calories({ weight: 4, species: 'cat', state: 'neutered' }), 240);
  assert.deepEqual(travel('2026-01-01'), ['2026-01-31', '2026-05-01']);
  assert.deepEqual(travel('2026-10-31'), ['2026-11-30', '2027-03-02']);
});
