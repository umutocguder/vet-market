// Created by 11Hopem
import type { Hono } from 'hono';
import { all } from './db.ts';
import { ORIGIN, Plain, SUPPORT } from './layout.tsx';
import type { Env } from './types.ts';

const UPDATED = '28 Aralık 2026';
const Contact = () => <p>Sorular ve başvurular için: <a href={SUPPORT} rel="noopener">+90 507 490 26 05 (WhatsApp)</a>, Ankara, Türkiye.</p>;

const Data = () => (
  <Plain title="KVKK aydınlatma metni" path="/data-protection" description="11Clinics hangi kişisel verileri, neden ve ne kadar süre işliyor.">
    <h1>KVKK aydınlatma metni</h1>
    <p class="updated">Son güncelleme: {UPDATED}</p>
    <p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 10. maddesi uyarınca 11Clinics hesabı açan klinikler için hazırlandı. Hesap verilerinin sorumlusu, 11Clinics'i işleten 11Hopem'dir.</p>
    <h2>İşlenen veriler</h2>
    <ul class="bars">
      <li>Hesap: e-posta adresin, tuzlanıp özetlenmiş parolan ve kurtarma kodunun özeti. Parolanın kendisini saklamıyoruz.</li>
      <li>Klinik: sitende yayımlamak için yazdığın bilgiler ve yüklediğin görseller.</li>
      <li>Güvenlik: giriş, hatalı giriş, parola değişikliği ve yayına alma kayıtları. IP adresi açık olarak saklanmaz, her gün değişen bir özetle tutulur.</li>
      <li>Teknik kayıt: Cloudflare, siteyi sunmak ve korumak için IP adresi ve istek bilgisini işler.</li>
    </ul>
    <h2>Amaç ve hukuki sebep</h2>
    <p>Hesap ve klinik verileri, hizmeti sunmak için işlenir (KVKK m.5/2-c, sözleşmenin ifası). Güvenlik kayıtları, hizmeti kötüye kullanıma karşı korumak için işlenir (m.5/2-f, meşru menfaat). Pazarlama için veri işlemiyoruz.</p>
    <h2>Hasta sahiplerinin verisi</h2>
    <p>Hasta sahiplerinin adı, telefonu ve hayvanlarının kayıtları için veri sorumlusu kliniktir. 11Hopem bu verileri yalnız kliniğin adına işler. Her klinik sitesinde hasta sahipleri için ayrı bir aydınlatma metni vardır.</p>
    <h2>Aktarım</h2>
    <p>Veriler Cloudflare altyapısında, Avrupa Birliği'nde saklanır; Cloudflare veri işleyendir. Verilerini satmıyor, reklam şirketleriyle paylaşmıyoruz. Sunucular yurt dışında olduğundan verilerin yurt dışına aktarılmış olur.</p>
    <h2>Süre</h2>
    <p>Kayıtların, sen silene ya da hesabını kapatana kadar durur. Sitedeki formlardan gelen talepler 12 ay, güvenlik kayıtları 90 gün, günlük yedekler 14 gün sonra silinir.</p>
    <h2>Hakların</h2>
    <p>KVKK m.11 kapsamında verilerini öğrenebilir, düzeltilmesini ya da silinmesini isteyebilir, işlenmesine itiraz edebilirsin. Hesap sayfandan verilerini indirebilir ve hesabını kendin silebilirsin.</p>
    <Contact />
  </Plain>
);

const Privacy = () => (
  <Plain title="Gizlilik" path="/privacy" description="11Clinics gizlilik politikası: çerezler, güvenlik ve veri paylaşımı.">
    <h1>Gizlilik</h1>
    <p class="updated">Son güncelleme: {UPDATED}</p>
    <h2>Çerezler</h2>
    <p>Panele giriş yaptığında, oturumunu açık tutan bir zorunlu çerez kullanılır. Bir saat işlem yapmazsan geçersiz olur. Klinik sitelerini gezenlere çerez bırakılmaz. Reklam ya da izleme çerezi, üçüncü taraf analiz aracı yoktur.</p>
    <h2>Güvenlik</h2>
    <ul class="bars">
      <li>Bütün trafik HTTPS ile şifrelenir.</li>
      <li>Parolalar tuzlu PBKDF2 özetiyle saklanır.</li>
      <li>Beş hatalı girişten sonra deneme 15 dakika kilitlenir.</li>
      <li>Formlar otomatik gönderime karşı tek kullanımlık bir bulmacayla korunur. Bulmaca tarayıcında çözülür, başka bir şirkete bilgi gitmez.</li>
      <li>Her klinik yalnız kendi kayıtlarına erişir. Hasta sayfaları tahmin edilemeyen bağlantılarla açılır ve arama motorlarına kapalıdır.</li>
      <li>Kayıtlar her gece yedeklenir.</li>
    </ul>
    <h2>Paylaşım</h2>
    <p>Verilerin yalnız siteyi barındıran Cloudflare tarafından, bizim adımıza işlenir. Yetkili bir makam yasal bir talepte bulunursa yalnız istenen bilgi verilir. WhatsApp bağlantısına dokunduğunda WhatsApp'ın kendi kuralları geçerlidir.</p>
    <p>Kişisel verilerin için <a href="/data-protection">KVKK aydınlatma metnine</a> bak.</p>
    <Contact />
  </Plain>
);

const Terms = () => (
  <Plain title="Kullanım koşulları" path="/terms" description="11Clinics kullanım koşulları: hizmet, kliniğin sorumlulukları ve veri işleme kuralları.">
    <h1>Kullanım koşulları</h1>
    <p class="updated">Son güncelleme: {UPDATED}</p>
    <h2>Hizmet</h2>
    <p>11Clinics, 11Hopem'in veteriner kliniklerine sunduğu bir web sitesi ve hasta paneli hizmetidir. Hesap açarak bu koşulları kabul edersin. Hizmet beta süresince ücretsizdir. Özellikler değişebilir; hizmeti kapatırsak verini indirebilmen için en az 30 gün önce sitede duyururuz.</p>
    <h2>Kliniğin sorumlulukları</h2>
    <ul class="bars">
      <li>Yalnız temsil etmeye yetkili olduğun, çalışma izni olan bir klinik için site açabilirsin.</li>
      <li>Yayımladığın bilgilerin doğruluğundan ve veteriner hekimlik mesleğinin tanıtım kurallarına uygunluğundan sen sorumlusun.</li>
      <li>İlaç satışı ya da ilaç tanıtımı yapılamaz.</li>
      <li>Karne, tahlil ve yatış kayıtlarının içeriği sana aittir. Yasaların istediği kayıtları ayrıca tutmalısın; 11Clinics resmî kayıt sistemi değildir.</li>
      <li>Yasalara aykırı, yanıltıcı ya da başkasının hakkını ihlal eden içerik yayımlanamaz. Kurallara aykırı içerik kaldırılabilir, hesap kapatılabilir.</li>
    </ul>
    <h2>Hasta sahiplerinin verisi</h2>
    <p>Hasta sahiplerinin kişisel verilerinde veri sorumlusu sensin, 11Hopem veri işleyendir. 11Hopem bu verileri:</p>
    <ul class="bars">
      <li>yalnız hizmeti sunmak için ve senin panelde verdiğin talimatlarla işler,</li>
      <li>başka amaçla kullanmaz, barındırma sağlayıcısı Cloudflare dışında kimseyle paylaşmaz,</li>
      <li>erişimi ve kayıtları gizlilik sayfasındaki önlemlerle korur,</li>
      <li>bir ihlal öğrenirse sana gecikmeden bildirir,</li>
      <li>hesabını sildiğinde siler; yedeklerden en geç 14 gün içinde çıkar.</li>
    </ul>
    <p>Hasta sahiplerini bilgilendirmek, gerekiyorsa onaylarını almak ve başvurularını yanıtlamak senin yükümlülüğündür.</p>
    <h2>Rehber ve hesaplayıcılar</h2>
    <p>Klinik sitelerindeki acil durum rehberi ve hesaplayıcılar genel bilgidir, veteriner hekim muayenesinin yerine geçmez. Klinik bunları sitesinde kapatabilir.</p>
    <h2>Fikri haklar</h2>
    <p>Yazılım ve marka 11Hopem'e, girdiğin içerik sana aittir. İçeriğini yalnız hizmeti sunmak için kullanırız.</p>
    <h2>Sorumluluk sınırı</h2>
    <p>Hizmet olduğu gibi sunulur; kesintisiz ya da hatasız çalışacağı garanti edilmez. Kasıt ve ağır kusur dışında dolaylı zararlardan sorumlu değiliz. Yasadan doğan hakların saklıdır.</p>
    <h2>Uygulanacak hukuk</h2>
    <p>Türk hukuku uygulanır. Tüketicinin yasadan doğan başvuru yolları saklı kalmak üzere Ankara mahkemeleri yetkilidir.</p>
    <Contact />
  </Plain>
);

export function legalRoutes(app: Hono<Env>) {
  app.get('/data-protection', (c) => c.html(<Data />));
  app.get('/privacy', (c) => c.html(<Privacy />));
  app.get('/terms', (c) => c.html(<Terms />));
  app.get('/robots.txt', (c) => c.text(`User-agent: *\nDisallow: /app\nDisallow: /account\nSitemap: ${ORIGIN}/sitemap.xml\n`));
  app.get('/sitemap.xml', async (c) => {
    const clinics = await all<{ slug: string }>(c.env.DB, 'SELECT slug FROM clinics WHERE published = 1 ORDER BY created_at LIMIT 5000');
    const paths = ['/', '/data-protection', '/privacy', '/terms', ...clinics.map(({ slug }) => `/${slug}`)];
    return c.body(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${ORIGIN}${path}</loc></url>`).join('')}</urlset>\n`, 200, { 'content-type': 'application/xml; charset=utf-8' });
  });
}
