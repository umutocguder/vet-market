// Created by 11Hopem
import { createHash } from 'node:crypto';
import app from '../dist/worker.mjs';
import { bucket, database } from './d1.mjs';

export const environment = () => ({ DB: database(), FILES: bucket(), SECRET: 'test-secret' });

/** A small browser: keeps cookies, solves the puzzle and posts forms. */
export function browser(env, address = '10.0.0.1') {
  const base = 'https://clinics.11hopem.com';
  const cookies = new Map();
  const send = async (path, init = {}) => {
    const response = await app.fetch(new Request(base + path, {
      redirect: 'manual', ...init,
      headers: { 'cf-connecting-ip': address, cookie: [...cookies].map(([name, value]) => `${name}=${value}`).join('; '), ...init.headers },
    }), env, { waitUntil() {}, passThroughOnException() {} });
    for (const line of response.headers.getSetCookie()) {
      const [pair, ...rest] = line.split(';');
      const [name, value] = pair.split('=');
      if (/max-age=0/i.test(rest.join(';')) || !value) cookies.delete(name);
      else cookies.set(name, value);
    }
    return response;
  };
  const get = async (path, headers) => {
    const response = await send(path, { headers });
    return { status: response.status, headers: response.headers, location: response.headers.get('location'), text: await response.text() };
  };
  const post = async (path, form = {}, headers = {}) => {
    const body = form instanceof FormData ? form : new URLSearchParams(form);
    const response = await send(path, { method: 'POST', body, headers: { origin: base, ...headers } });
    return { status: response.status, headers: response.headers, location: response.headers.get('location'), text: await response.text() };
  };
  const human = async (path) => {
    const puzzle = (await get(path)).text.match(/data-puzzle="([^"]+)"/)[1];
    for (let answer = 0; ; answer++) {
      if (createHash('sha256').update(`${puzzle}:${answer}`).digest('hex').startsWith('000')) return `${puzzle}:${answer}`;
    }
  };
  const signup = async (email = 'owner@example.com', password = 'correct horse') => {
    const page = await post('/signup', { email, password, terms: 'on', human: await human('/signup') });
    return page.text.match(/<code>([^<]+)<\/code>/)?.[1];
  };
  return { get, post, human, signup, send, cookies, base };
}

export const CLINIC = { name: 'Test Clinic', license: 'TR-1', tagline: 'Hello', about: '', city: 'Ankara', district: 'Kale', address: 'Street 1', phone: '0532 000 00 00', emergency: '', whatsapp: '', email: '', instagram: '', 'weekday.from': '09:00', 'weekday.to': '18:00', 'saturday.from': '10:00', 'saturday.to': '14:00', 'sunday.from': '', 'sunday.to': '', color: '#0f766e', tools: 'on' };
/** Saves and publishes a clinic for a signed-in account. */
export async function open(owner, slug, published = true) {
  await owner.post('/app/clinic', { ...CLINIC, slug });
  if (published) await owner.post('/app/clinic/publish', { published: '1', sure: 'on' });
}
export const run = (env, seconds) => app.scheduled({ scheduledTime: seconds * 1000 }, env);
export { app };
