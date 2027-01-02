// Created by 11Hopem
import type { FC } from 'hono/jsx';
import { DESCRIPTION, Document, Footer, Mark, NAME, ORIGIN, SiteHead } from './core/layout.tsx';

const FEATURES: [string, string][] = [
  ['Klinik sitesi', 'Hizmetlerin, hekimlerin, çalışma saatlerin ve iletişim bilgilerin kendi adresinde yayına girer.'],
  ['Randevu talepleri', 'Hasta sahibi gün ve saat önerir. Talep paneline düşer, onaylar ve tek dokunuşla WhatsApp\'tan yanıtlarsın.'],
  ['Dijital sağlık karnesi', 'Her hastanın karekodlu bir karnesi olur. Aşısı yaklaşanlar panelinde listelenir.'],
  ['Tahlil sonuçları', 'Sonuçları girersin; aralık dışındakiler işaretlenir. Sahibine gizli bağlantıyı gönderirsin.'],
  ['Yatan hasta takibi', 'Ateş, nabız ve notları işlersin. Sahibi durumu aramadan görür.'],
  ['Kayıp hayvan bildirimi', 'Hayvanı bulan kişi karekodu okutup sana yazar. Sahibinin telefonu ona görünmez.'],
];
const LIMITS = ['E-posta ya da SMS göndermez; yeni talepler panelde görünür.', 'Online ödeme almaz, ilaç satmaz.', 'Bir hesap bir klinik içindir; çalışanlara ayrı giriş henüz yok.', 'Bakanlık kayıtlarına bağlı değildir, resmî karne ya da pasaportun yerine geçmez.'];
const QUESTIONS: [string, string][] = [
  ['Hasta bilgilerini kim görür?', 'Yalnız sen. Bir hastanın gizli bağlantısını alan kişi o sayfayı açar, ama sahibinin adı ve telefonu orada yazmaz. Bağlantıyı istediğin an yenileyebilirsin.'],
  ['Veriler nerede durur?', 'Cloudflare altyapısında, Avrupa Birliği\'nde. Her gece yedeklenir. Bütün kayıtlarını istediğin an indirebilirsin.'],
  ['Hasta sahibinin hesap açması gerekir mi?', 'Hayır. Bağlantıya dokunması ya da karekodu okutması yeter.'],
];

export const Landing: FC<{ signedIn: boolean; preview?: boolean }> = ({ signedIn, preview }) => {
  const action = preview ? { href: '/demo', label: 'Örnek kliniği gez' } : signedIn ? { href: '/app', label: 'Panele git' } : { href: '/signup', label: 'Ücretsiz başla' };
  return (
    <Document title={`${NAME}: veteriner kliniğin için site ve hasta paneli`} description={DESCRIPTION} path="/" structured={{
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: NAME, url: ORIGIN, description: DESCRIPTION, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'tr',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }, author: { '@type': 'Organization', name: '11Hopem', url: 'https://11hopem.com' },
    }}>
      <SiteHead signedIn={signedIn} preview={preview} />
      <main id="main">
      <section class="hero">
        <div class="wrap hero-grid">
          <div class="hero-text">
            <h1>Kliniğin internette, hastaların elinin altında</h1>
            <p>Veteriner kliniğine bir site ve hasta paneli. Randevu talebi panele düşer, aşı karnesi ve tahlil sonucu hasta sahibinin telefonuna gider.</p>
            {preview && <p>Hazırlanıyor, kayıt henüz açık değil.</p>}
            <p class="actions"><a class="btn light" href={action.href}>{action.label}</a>{preview ? <a class="btn quiet" href="#features">Neler yapıyor?</a> : <a class="btn quiet" href="/demo">Örnek kliniği gez</a>}</p>
          </div>
          <div class="demo" aria-label="Örnek karne">
            <h2>Limon</h2><p>Kedi, Tekir, kısır</p>
            <table><thead><tr><th>Uygulama</th><th>Durum</th></tr></thead><tbody><tr><td>Karma aşı</td><td><span class="tag warn">Yaklaştı</span></td></tr><tr><td>Kuduz aşısı</td><td><span class="tag good">Güncel</span></td></tr><tr><td>Dış parazit</td><td><span class="tag bad">Zamanı geçti</span></td></tr></tbody></table>
            <p class="sample">Örnek kayıttır. <a href="/demo/passport/sample">Karnenin tamamını aç</a></p>
          </div>
        </div>
      </section>
      <section class="story"><div class="wrap story-grid"><Mark ground="light" height={300} class="mark big" /><p>İlk 1 sensin. <strong>İkincisi sana gelen patidir.</strong></p></div></section>
      <section class="wrap rows" id="features"><h2>Neler yapıyor</h2><dl>{FEATURES.map(([name, body]) => <div><dt>{name}</dt><dd>{body}</dd></div>)}</dl></section>
      <section class="honest"><div class="wrap split">
        <div><h2>Fiyat</h2><p>Beta süresince ücretsiz, kart istemiyoruz. İleride ücretli plan açılırsa onayın olmadan ücret alınmaz.</p></div>
        <div><h2>Bugün yapmadıkları</h2><ul class="bars">{LIMITS.map((item) => <li>{item}</li>)}</ul></div>
      </div></section>
      <section class="wrap rows"><h2>Sorular</h2><div>{QUESTIONS.map(([question, answer]) => <details><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <section class="closing"><div class="wrap"><h2>Kliniğin internette, hastaların elinin altında</h2><a class="btn light" href={action.href}>{action.label}</a></div></section>
      </main>
      <Footer />
    </Document>
  );
};
