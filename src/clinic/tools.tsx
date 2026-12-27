// Created by 11Hopem
import type { Child, FC } from 'hono/jsx';
import { Field } from '../core/layout.tsx';

const SIGNS: [string, string][] = [
  ['Nefes almakta zorlanıyor', 'Ağzı açık soluyor, dili ya da diş etleri mor veya bembeyaz.'],
  ['Karnı şiş, kusmaya çalışıyor ama çıkaramıyor', 'Özellikle iri köpeklerde mide dönmesi olabilir. Dakikalar önemlidir.'],
  ['İdrar yapamıyor', 'Erkek kedide kuma sık gidip idrar çıkaramamak acildir.'],
  ['Zehirli bir şey yedi', 'Zambak (kedi), parasetamol, fare zehri, ksilitol, üzüm, antifriz. Kusturmaya çalışma, ambalajı yanına al.'],
  ['Düştü ya da araba çarptı', 'Dışarıdan yara görünmese de iç kanama olabilir. Sert ve düz bir zeminde taşı.'],
  ['Nöbet geçiriyor ya da bayıldı', 'Ağzına elini sokma, çevresindeki sert eşyaları uzaklaştır, süreyi not et.'],
  ['Durmayan kanama', 'Temiz bir bezle bastır ve bezi kaldırmadan yola çık.'],
];

export const Guide: FC<{ call: Child }> = ({ call }) => (
  <>
    <section class="wrap rows guide-top"><div><h1>Beklemeden ara</h1><p class="aside">Bu belirtilerden biri varsa araştırmayı bırak, kliniği ara ve yola çık.</p><p>{call}</p></div>
      <dl>{SIGNS.map(([sign, detail]) => <div><dt>{sign}</dt><dd>{detail}</dd></div>)}</dl></section>
    <section class="tinted"><div class="wrap block tools">
      <h2>Hesaplayıcılar</h2>
      <p>Sonuçlar genel bilgidir, muayenenin yerine geçmez. Yazdıkların tarayıcında kalır, kimseye gönderilmez.</p>
      <form class="sheet" data-tool="chocolate">
        <h3>Çikolata yedi</h3>
        <div class="grid"><Field label="Kilosu (kg)" name="weight" inputmode="decimal" required /><Field label="Yediği miktar (gram)" name="grams" inputmode="decimal" required />
          <Field label="Çikolata" name="type" as="select" options={[['milk', 'Sütlü'], ['dark', 'Bitter (kakaosu yüksek)'], ['baking', 'Pastacılık çikolatası'], ['cocoa', 'Kakao tozu'], ['white', 'Beyaz']]} /></div>
        <button class="btn accent">Hesapla</button><output aria-live="polite" />
      </form>
      <form class="sheet" data-tool="calories">
        <h3>Günlük kalori</h3>
        <div class="grid"><Field label="Tür" name="species" as="select" options={[['cat', 'Kedi'], ['dog', 'Köpek']]} /><Field label="Kilosu (kg)" name="weight" inputmode="decimal" required />
          <Field label="Durumu" name="state" as="select" options={[['neutered', 'Yetişkin, kısır'], ['intact', 'Yetişkin, kısır değil'], ['slim', 'Kilo vermesi gerekiyor'], ['young', 'Yavru']]} /></div>
        <button class="btn accent">Hesapla</button><output aria-live="polite" />
      </form>
      <form class="sheet" data-tool="travel">
        <h3>Avrupa Birliği'ne seyahat takvimi</h3>
        <p>Türkiye'den AB'ye giden kedi ve köpeklere mikroçip, kuduz aşısı ve kuduz antikor testi gerekir.</p>
        <div class="grid"><Field label="Mikroçipten sonraki kuduz aşısı" name="vaccine" type="date" required /></div>
        <button class="btn accent">Tarihleri göster</button><output aria-live="polite" />
      </form>
    </div></section>
    <section class="wrap rows"><h2>Ameliyattan önce</h2><dl>
      <div><dt>Açlık süresini hekiminden öğren</dt><dd>Süre yaşa, türe ve hastalığa göre değişir. Yavrular uzun aç bırakılmaz.</dd></div>
      <div><dt>Kullandığı her şeyi söyle</dt><dd>İlaç, takviye, son aşı tarihi ve daha önce anesteziye verdiği tepki.</dd></div>
      <div><dt>Kendin ilaç verme</dt><dd>İnsan ağrı kesicileri kedi ve köpek için öldürücü olabilir.</dd></div>
      <div><dt>Eve dönüşü hazırla</dt><dd>Sessiz ve ılık bir köşe, yakalık ve o gün yanında kalacak biri.</dd></div>
    </dl></section>
  </>
);
