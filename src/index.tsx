// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.
import { Hono, type MiddlewareHandler } from 'hono';
import { panelRoutes } from './clinic/panel.tsx';
import { siteRoutes } from './clinic/site.tsx';
import { tidy } from './clinic/store.ts';
import { accountRoutes, session } from './core/auth.tsx';
import { backup } from './core/backup.ts';
import { Plain } from './core/layout.tsx';
import { legalRoutes } from './core/legal.tsx';
import type { Env } from './core/types.ts';
import { log, Problem } from './core/util.ts';
import { Landing } from './landing.tsx';

const POLICY = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";

const guard: MiddlewareHandler<Env> = async (c, next) => {
  // Forms may only be posted from our own pages.
  if (c.req.method !== 'GET' && c.req.method !== 'HEAD') {
    const from = c.req.header('origin');
    if (!from || from === 'null' || new URL(from).host !== new URL(c.req.url).host) return c.text('Forbidden', 403);
  }
  await next();
  const headers = c.res.headers;
  headers.set('content-security-policy', POLICY);
  headers.set('x-frame-options', 'DENY');
  // Without no-transform Cloudflare adds its visit counter to our pages, and we promise there is none.
  if (headers.get('content-type')?.startsWith('text/html')) headers.set('cache-control', `${headers.get('cache-control') ?? 'no-cache'}, no-transform`);
  headers.set('strict-transport-security', 'max-age=31536000; includeSubDomains');
  headers.set('x-content-type-options', 'nosniff');
  if (!headers.has('referrer-policy')) headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()');
};

const message = (title: string, body: string) => <Plain title={title} hidden><h1>{title}</h1><p>{body}</p><p><a class="btn" href="/">Ana sayfaya dön</a></p></Plain>;

/** Before launch only the landing page and the made-up clinic are open: no accounts, no stored data, no database bound. */
const preview: MiddlewareHandler<Env> = async (c, next) => {
  if (!c.env.PREVIEW) return next();
  c.header('x-robots-tag', 'noindex, nofollow');
  const { path, method } = c.req;
  const legal = { '/data-protection': 'data-protection', '/privacy': 'privacy-policy', '/terms': 'terms-of-service' }[path];
  if (legal) return c.redirect(`https://www.11hopem.com/legal/${legal}.html`, 302);
  if (path === '/robots.txt') return c.text('User-agent: *\nAllow: /\n');
  if (/^\/demo\/guide/.test(path)) return c.html(message('Rehber henüz açık değil', 'Acil durum rehberi ve hesaplayıcılar, bir veteriner hekim inceledikten sonra açılacak.'));
  if (method === 'GET' || method === 'HEAD') {
    if (path === '/' || /^\/demo(\/|$)/.test(path)) return next();
    if (!/^\/(signup|login|reset|app|account)(\/|$)/.test(path)) return c.notFound();
  }
  return c.html(message('Kayıt henüz açık değil', '11Clinics hazırlanıyor. Şimdilik örnek kliniği gezebilirsin. Kliniğin için ilk açılanlardan olmak istersen 11hopem.com üzerinden bize yaz.'));
};

const app = new Hono<Env>();
app.use(guard);
app.use(preview);
app.use(session);
app.get('/', (c) => c.html(<Landing signedIn={!!c.get('user')} preview={!!c.env.PREVIEW} />));
legalRoutes(app);
accountRoutes(app);
panelRoutes(app);
siteRoutes(app);

app.notFound((c) => c.html(message('Sayfa bulunamadı', 'Bağlantı değişmiş ya da kaldırılmış olabilir.'), 404));
app.onError((error, c) => {
  if (error instanceof Problem) {
    if (error.status === 404) return c.html(message('Sayfa bulunamadı', error.message), 404);
    return c.html(<Plain title="Bir sorun var" hidden><h1>Bir sorun var</h1><p>{error.message}</p><p><button type="button" class="btn" data-back>Geri dön ve düzelt</button></p></Plain>, error.status);
  }
  // The path of a shared page holds its secret, so only the first part is logged.
  log('error', { path: c.req.path.split('/').slice(0, 3).join('/'), message: error.message, stack: error.stack?.slice(0, 1500) });
  return c.html(message('Bir şeyler ters gitti', 'Sorun bizde. Birkaç dakika sonra tekrar dene.'), 500);
});

export default {
  fetch(request: Request, env: Env['Bindings'], context: ExecutionContext) {
    const url = new URL(request.url);
    if (url.protocol === 'http:' && url.hostname.endsWith('.11hopem.com')) return Response.redirect(url.href.replace('http:', 'https:'), 308);
    return app.fetch(request, env, context);
  },
  async scheduled(event: ScheduledController, env: Env['Bindings']) {
    const results = await Promise.allSettled([tidy(env), backup(env, Math.floor((event.scheduledTime || Date.now()) / 1000))]);
    for (const result of results) if (result.status === 'rejected') log('job_failed', { message: String(result.reason) });
  },
};
