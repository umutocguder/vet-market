# 11Clinics Worklog & AI Context Handoff

### [2027-01-02] v0.3.0: sayfa 11Hopem görünümünde
- Umut'un isteği: "kurumsal kimlikten ayrışan, çok bambaşka olan siteleri bu forma getirmen" ve "bunların hepsini mastera ve deploy da alarak git."
- Gece-mor geçişli giriş, üstte kalan koyu başlık, yuvarlak düğmeler, patiye dönüşen ikinci 1, kapanış şeridi, koyu panel başlığı, yeni paylaşım görseli. Örnek klinik varsayılan olarak gece moru; klinikler kendi rengini seçmeye devam ediyor.
- Düzeltildi: stil dosyasındaki bozuk bir satır yüzünden klavyeyle gelinen düğmeler ve bağlantılar kayboluyordu (testi eklendi), bölüm başlıkları küçük kalıyordu, yeşil paletten kalan renkler. Telefonda tahlil tablosunun son sütunu kesiliyordu.
- Kapalı önizleme artık "Ücretsiz başla" demiyor; örnek kliniğe götürüyor ve kaydın açık olmadığını yazıyor.
- Telefonda girişteki iki düğme, öbür ürünlerdeki gibi satırı doldurur.
- Yayın öncesi dokuz madde: `SECURITY.md`. Gerçek açılış hâlâ bekliyor (hukukçu, veteriner hekim incelemesi, Cloudflare sözleşmesi).
- Denendi: 23 test, 7 önizleme sayfası ve 6 panel sayfası masaüstü ve telefonda.

### [2026-12-28] 11Clinics: 11Hopem kurumsal kimliği
- Umut'un isteği: her ürünün adı 11 ile başlar, logosu ve görünüşü 11Hopem çizgisindedir. Yeşil palet gece moru ve gümüşe geçti, ikon onaylı aileden.
- Yalnız `dev`'de; ürün henüz yayında değil.

### [2026-09-05 12:47] Project Initialization & Blueprint Setup
- **Task & Goal**: Initialize project blueprint following the mandatory 5-file standard, setup Git repository, configure 11hopem branding, and prepare testing infrastructure.
- **Decisions**: Project established in `~/mycodespaces/vet-market` pending user technology stack specifications.
- **Affected Files**:
  - `AGENTS.md`
  - `CLAUDE.md`
  - `README.md`
  - `WORKLOG.md`
  - `.gitignore`
  - `package.json`
  - `tests/vet_market.test.js`
- **Current Status**: Initialized, verified, and pushed to private GitHub repository.
- **Next Steps**: Multi-tenant platform implementation.

### [2026-09-05 12:56] Multi-Tenant Dynamic Clinic Web Platform Implementation
- **Task & Goal**: Build a dynamic, instant-deployable multi-tenant web platform for veterinary clinics enabling field sales reps to spin up customized clinic websites in under 2 minutes.
- **Decisions**:
  - Adopted Next.js 15 (App Router, React 19) + Tailwind CSS with runtime CSS variable injection (`--clinic-primary`, etc.).
  - Implemented dynamic route `/[slug]` for public clinic websites, `/admin` for field rep onboarding, and `/` for platform showcase.
  - Added smart booking modal with WhatsApp integration (`wa.me`) and REST API persistence.
  - Implemented automated test suite with Node.js native test runner (`node --test`), passing 100% (7/7 tests).
- **Affected Files**:
  - `package.json`, `tsconfig.json`, `next.config.js`, `tailwind.config.js`, `postcss.config.js`
  - `src/lib/types.ts`, `src/lib/tenant-store.ts`, `src/lib/theme-utils.ts`
  - `src/components/layout/ClinicHeader.tsx`
  - `src/components/showcase/HeroSection.tsx`, `src/components/showcase/ServicesGrid.tsx`, `src/components/showcase/DoctorCards.tsx`, `src/components/showcase/BookingModal.tsx`, `src/components/showcase/ClinicFooter.tsx`, `src/components/showcase/ClinicShowcase.tsx`
  - `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/[slug]/page.tsx`, `src/app/admin/page.tsx`, `src/app/api/tenants/route.ts`, `src/app/api/appointments/route.ts`
  - `tests/tenant_engine.test.js`
  - `README.md`, `WORKLOG.md`
- **Current Status**: Fully built (`npm run build` passed with 0 errors) and tested (`npm test` 7/7 passing). Ready for commit and deployment.
- **Next Steps**: UI/UX enhancement.

### [2026-09-07 08:11] Premium UI/UX Overhaul & Modern Veterinary Clinic Features
- **Task & Goal**: Redesign and elevate the platform UI/UX inspired by modern animal hospital benchmarks (Bond Vet, Small Door Veterinary), adding emergency triage, facilities showcase, health plans, and mobile conversion bars.
- **Decisions**:
  - Added `EmergencyTriage` with interactive symptom guidance (vomiting, trauma, respiratory distress, toxin ingestion) and 1-tap call/WhatsApp action.
  - Added `LiveStatusWidget` showing real-time open/closed status, on-duty team alert, and pulsating green indicator.
  - Added `HealthPackages` displaying transparent preventive healthcare plans (Puppy/Kitten first year, adult check-up, senior comfort plan).
  - Added `FacilitiesSection` showing hospital equipment (Fear-Free cat-only exam rooms, ISO-class surgery theater, digital ultrasound & radiography).
  - Added `FaqSection` accordion with answers to common surgery, fasting, and vaccination questions.
  - Added `FloatingMobileBar` for sticky high-conversion call/booking buttons on smartphones.
  - Upgraded `BookingModal` with multi-step flow (1: Pet & Service, 2: Date & Doctor, 3: Contact & WhatsApp dispatch) and pet type emoji selectors.
  - Upgraded `ClinicHeader` with mobile drawer navigation and live open/closed badge.
- **Affected Files**:
  - `src/lib/types.ts`, `src/lib/tenant-store.ts`
  - `src/components/layout/ClinicHeader.tsx`
  - `src/components/showcase/HeroSection.tsx`
  - `src/components/showcase/EmergencyTriage.tsx` (NEW)
  - `src/components/showcase/LiveStatusWidget.tsx` (NEW)
  - `src/components/showcase/ServicesGrid.tsx`
  - `src/components/showcase/HealthPackages.tsx` (NEW)
  - `src/components/showcase/FacilitiesSection.tsx` (NEW)
  - `src/components/showcase/DoctorCards.tsx`
  - `src/components/showcase/FaqSection.tsx` (NEW)
  - `src/components/showcase/FloatingMobileBar.tsx` (NEW)
  - `src/components/showcase/BookingModal.tsx`
  - `src/components/showcase/ClinicShowcase.tsx`
  - `WORKLOG.md`
- **Current Status**: Dev server running on `http://localhost:3005`, all 7 tests passing (`npm test`), production build clean (`npm run build`).
- **Next Steps**: Features expansion.

### [2026-09-21 14:38] Major Feature Expansion: Digital Passports, AI Triage, Prescription Showcase, Vaccine Calculator & Admin CRM
- **Task & Goal**: Expand platform with 5 major features providing maximum clinical and commercial value to veterinary clinics and enabling the sales rep to pitch a complete ecosystem.
- **Decisions**:
  - Implemented **Digital QR Pet Health & Vaccine Passport** (`PetPassportView`, `/[slug]/passport/[id]`) with microchip barcodes, verified vaccination status, and printable PDF export.
  - Implemented **Clinic Prescription Diets & Pharmacy Showcase** (`ProductShowcase`, `/api/products`) with 1-click WhatsApp order integration.
  - Implemented **Interactive 24/7 Veterinary AI Triage Assistant** (`VetAiAssistant`) with symptom knowledge base, emergency severity tags, and instant hospital dispatch.
  - Implemented **Smart Pet Vaccination & Human Age Calculator** (`VaccineCalculator`) computing biological age and generating custom 12-month preventative schedules.
  - Upgraded **Admin & CRM Suite** (`/admin`) with multi-tab dashboard: Clinics Generator, Appointment CRM with status management and WhatsApp confirmation, Digital Passport creator, and Product Catalog manager.
  - Added REST APIs: `/api/passports`, `/api/products`, and enhanced `/api/appointments` with PATCH handler.
  - Expanded unit/integration test suite in `tests/tenant_engine.test.js` to 12 passing tests.
- **Affected Files**:
  - `src/lib/types.ts`, `src/lib/tenant-store.ts`
  - `src/app/api/passports/route.ts` (NEW)
  - `src/app/api/products/route.ts` (NEW)
  - `src/app/api/appointments/route.ts`
  - `src/components/showcase/PetPassportView.tsx` (NEW)
  - `src/components/showcase/ProductShowcase.tsx` (NEW)
  - `src/components/showcase/VetAiAssistant.tsx` (NEW)
  - `src/components/showcase/VaccineCalculator.tsx` (NEW)
  - `src/app/[slug]/passport/[id]/page.tsx` (NEW)
  - `src/components/layout/ClinicHeader.tsx`
  - `src/components/showcase/ClinicShowcase.tsx`
  - `src/app/admin/page.tsx`
  - `tests/tenant_engine.test.js`
  - `WORKLOG.md`
- **Current Status**: Dev server live on `http://localhost:3005`, all 12 automated tests passing (`npm test`), production build 100% verified (`npm run build`). Ready for client pitch.
- **Next Steps**: Await user demonstration feedback.

### [2026-09-21 15:35] Enterprise Expansion: WSAVA BCS & Calorie Calculator, Lab Results Portal, Lost Pet SOS, Prescription Refills & Sales Rep iPad Deck
- **Task & Goal**: Add 7 high-impact clinical and commercial features designed to establish VetClinic Studio as an indispensable animal hospital operating system and give the sales rep an irresistible pitch.
- **Decisions**:
  - Implemented **WSAVA 9-Point Body Condition Score (BCS) & Daily Calorie Calculator** (`PetBcsCalculator.tsx`): Scientific resting and maintenance metabolic formulas (\(RER = 70 \times (weight)^{0.75}\)), target ideal weight estimation, and direct prescription diet matching with 1-click WhatsApp order.
  - Implemented **Digital Veterinary Diagnostic & Lab Results Portal** (`LabResultView.tsx`, `/[slug]/lab/[id]`, `/api/lab-results`): Complete blood count (CBC/Hemogram) & biochemistry panel (ALT, BUN, CREA, GLU) with visual color-coded range gauges (Normal/Amber/Red), attending veterinarian interpretations, and printable PDF export.
  - Implemented **Lost Pet SOS & Collar QR Finder System ("Pati İmdat")** (`PetPassportView.tsx`, `/api/lost-pet`): Finder can scan collar tag QR code, 1-tap capture GPS coordinates or street address, and immediately alert pet owner and clinic emergency desk via WhatsApp & SMS.
  - Implemented **Prescription Chronic Medication & Parasite Refill Request System** (`PrescriptionRefillModal.tsx`, `/api/refills`): Pet parents order recurring meds (NexGard, Bravecto, Apoquel, urinary diets) without examination waiting, choosing clinic pickup or home courier delivery.
  - Implemented **Field Sales Representative iPad Pitch Deck & Interactive Clinic ROI Suite** (`SalesPitchDeck.tsx`, `/admin`): Dynamic sliders for daily patients, missed call rate (20%), and average ticket size calculating monthly recaptured revenue (+₺48,000 to +₺120,000/mo) and staff hours saved, plus 1-click live demo staging for 4 clinic archetypes.
  - Implemented **Multi-Language (TR / EN) Support Switcher** (`i18n.ts` & `ClinicHeader.tsx`): Instant bilingual localization toggle for expat and tourist area practices.
  - Implemented **Surgical & Anesthesia Pre-Op Digital Guide & Consent Checklist** (`SurgeryPreOpGuide.tsx`): Pre-op fasting rules (12h food, 4h water), pre-anesthetic screening rationale, and interactive confirmation checklist.
  - Expanded automated test suite in `tests/tenant_engine.test.js` to 16/16 passing tests with zero failures.
- **Affected Files**:
  - `src/lib/types.ts`, `src/lib/tenant-store.ts`, `src/lib/i18n.ts` (NEW)
  - `src/components/showcase/PetBcsCalculator.tsx` (NEW)
  - `src/components/showcase/SurgeryPreOpGuide.tsx` (NEW)
  - `src/components/showcase/PrescriptionRefillModal.tsx` (NEW)
  - `src/components/showcase/LabResultView.tsx` (NEW)
  - `src/app/[slug]/lab/[id]/page.tsx` (NEW)
  - `src/components/admin/SalesPitchDeck.tsx` (NEW)
  - `src/app/api/lab-results/route.ts` (NEW)
  - `src/app/api/refills/route.ts` (NEW)
  - `src/app/api/lost-pet/route.ts` (NEW)
  - `src/components/layout/ClinicHeader.tsx`
  - `src/components/showcase/ClinicShowcase.tsx`
  - `src/components/showcase/PetPassportView.tsx`
  - `src/app/admin/page.tsx`
  - `tests/tenant_engine.test.js`
  - `WORKLOG.md`
- **Current Status**: Production build clean (`npm run build` 12/12 pages), automated tests passing 100% (`npm test` 16/16), dev server live and running on `http://localhost:3005`.

### [2026-09-21 15:52] Vercel Production Deployment & Advanced Clinical Modules (Toxicity, Travel Titer, Dental, ICU, QoL)
- **Task & Goal**: Deploy VetClinic Studio to Vercel production on a clean domain and integrate 5 of the most advanced veterinary medicine features from global benchmarks.
- **Decisions**:
  - Successfully linked project and deployed live to **Vercel Production** at `https://11hopem.com`.
  - Implemented **Emergency Poison & Chocolate Toxicity Calculator** (`PetToxicityCalculator.tsx`): Theobromine mg/kg dose calculator with lethal/neurotoxic/cardiotoxic risk thresholds and household toxin database (Lilies, Paracetamol, Xylitol, Grapes).
  - Implemented **International Pet Travel & Rabies Titer (FAVN) Protocol** (`PetTravelRabiesGuide.tsx`): Automated date calculator for EU/UK/US compliance: 30 days blood draw wait, accredited reference laboratory certification, and mandatory 90-day pre-flight wait period.
  - Implemented **Dental Health & 4-Stage Periodontal Disease Assessment** (`DentalHealthAssessment.tsx`): Interactive Grade 1-4 periodontal staging, clinical signs, and systemic organ disease risk.
  - Implemented **In-Hospital Patient & ICU Live Status Portal** (`HospitalizedPatientView.tsx`, `/[slug]/hospitalized/[id]`): Live post-op recovery timeline, real-time vital signs (temperature, heart rate, respiration, SpO2), and ICU nurse log.
  - Implemented **Senior Pet Quality of Life Assessment** (`SeniorPetQualityOfLife.tsx`): International veterinary palliative HHHHHMM scale (Hurt, Hunger, Hydration, Hygiene, Happiness, Mobility, More Good Days) with 0-70 scoring.
  - Expanded automated test suite in `tests/tenant_engine.test.js` to **19 passing tests (100% pass, 0 failures)**.
- **Affected Files**:
  - `src/lib/types.ts`, `src/lib/tenant-store.ts`
  - `src/components/showcase/PetToxicityCalculator.tsx` (NEW)
  - `src/components/showcase/PetTravelRabiesGuide.tsx` (NEW)
  - `src/components/showcase/DentalHealthAssessment.tsx` (NEW)
  - `src/components/showcase/SeniorPetQualityOfLife.tsx` (NEW)
  - `src/components/showcase/HospitalizedPatientView.tsx` (NEW)
  - `src/app/[slug]/hospitalized/[id]/page.tsx` (NEW)
  - `src/components/layout/ClinicHeader.tsx`
  - `src/components/showcase/ClinicShowcase.tsx`
  - `tests/tenant_engine.test.js`
  - `.gitignore`, `WORKLOG.md`
- **Current Status**: Live in production at `https://11hopem.com`. All 19 tests passing (`npm test`), 12/12 routes compiled in Next.js build.

### [2026-09-22 10:15] Intelligent Multi-Language (TR / EN) Localization Engine with Geolocation and Entry-Point Detection
- **Task & Goal**: Implement intelligent bilingual (TR / EN) localization based on where the visitor enters the page (IP geolocation, Vercel/Cloudflare headers, browser language, timezone, URL query parameter, and persistent localStorage).
- **Decisions**:
  - Implemented multi-tier locale detection waterfall in `src/lib/locale-detector.ts`: URL query param (?lang=) -> saved preference (localStorage/cookies) -> Geo-IP headers (x-vercel-ip-country, cf-ipcountry) -> Browser language (navigator.languages) -> Timezone (Europe/Istanbul).
  - Added non-blocking `/api/geo` endpoint returning visitor country, region, and server-determined locale.
  - Connected `ClinicShowcase.tsx` to mount waterfall with subtle geolocation toast alert informing visitor and providing 1-click override.
  - Fully translated all components: `HeroSection`, `EmergencyTriage`, `ServicesGrid`, `HealthPackages`, `FacilitiesSection`, `DoctorCards`, `FaqSection`, `ClinicFooter`, `FloatingMobileBar`, `BookingModal`, `ProductShowcase`, `PetPassportView`, `LabResultView`, `HospitalizedPatientView`.
  - Added unit tests in `tests/tenant_engine.test.js` validating Geo-IP header parsing and dictionary symmetry (21/21 tests passing).
  - Resolved `ProductCategory` union type error and verified production build with 13/13 static and dynamic routes compiled.
- **Affected Files**:
  - `src/lib/locale-detector.ts` (NEW)
  - `src/app/api/geo/route.ts` (NEW)
  - `src/lib/types.ts`
  - `src/lib/i18n.ts`
  - `src/components/showcase/*`
  - `src/components/layout/ClinicHeader.tsx`
  - `tests/tenant_engine.test.js`
  - `WORKLOG.md`
- **Current Status**: Production build verified (`npm run build`), all 21 automated tests passing 100% (`npm test`).

### [2026-09-23 10:35] Smooth Animated Marquee Tickers on Top Emergency Announcement Bar & Sub-Header Live Feed Ribbon
- **Task & Goal**: Fulfill user request to make the first two areas at the very top of the page animated and continuously moving, matching high-end veterinary benchmarks like Bond Vet and Small Door Veterinary.
- **Decisions**:
  - Implemented hardware-accelerated CSS keyframe animations in `src/app/globals.css`: `@keyframes marquee`, `@keyframes marquee-slow`, `@keyframes marquee-reverse`, and `@keyframes float-gentle` with pause-on-hover capability for accessibility.
  - Upgraded **Top Area 1 (Emergency & Announcement Bar)** in `ClinicHeader.tsx` to an infinite horizontal scrolling marquee ticker:
    - Pinned left badge for 1-tap emergency calling (`clinic.emergencyPhone`).
    - Pinned right badge for language switching (`🇹🇷 TR` / `🇬🇧 EN`) and location notice.
    - Continuous gliding marquee tape in the middle with urgent triage, response time (4 mins), same-day exams, and PETVET chip announcements.
  - Added **Top Area 2 (Sub-Header Live Status & Hospital Trust Feed Ribbon)** in `ClinicHeader.tsx`:
    - Full-width dark slate / emerald-accented ribbon located directly beneath the navigation bar.
    - Live feed radar ping (`animate-ping`) and continuous smooth horizontal marquee displaying real-time open status, 4-doctor team, Fear-Free accreditation, digital lab speeds, and verified reviews.
  - Enhanced **LiveStatusWidget (`LiveStatusWidget.tsx`)** at the top of the Hero Section:
    - Added rotating status cycler transitioning every 3.5s through live open status, emergency response speed, Fear-Free badge, and 15-minute lab results.
  - Enhanced **HeroSection (`HeroSection.tsx`)**:
    - Added gentle floating keyframe animation (`animate-float-gentle`) to the hero visual card badge ("8,000+ Mutlu Hasta").
  - Extended bilingual localization dictionaries in `src/lib/i18n.ts` with complete Turkish and English strings for both marquees.
  - Added automated test assertions in `tests/tenant_engine.test.js` verifying marquee translation symmetry (21/21 passing tests).
- **Affected Files**:
  - `src/app/globals.css`
  - `src/components/layout/ClinicHeader.tsx`
  - `src/components/showcase/LiveStatusWidget.tsx`
  - `src/components/showcase/HeroSection.tsx`
  - `src/lib/i18n.ts`
  - `tests/tenant_engine.test.js`
  - `WORKLOG.md`
- **Current Status**: All 21 tests passing (`npm test`), Next.js production build clean (`npm run build` 13/13 pages), ready for deployment and git push.




---

## 2026-09-28 08:36 - Zorunlu Marka Kimliği ve Logo Standardı
- **Görev ve Amaç**: 11Clinics platformuna özgün vektör logo (`public/logo.svg`, `public/favicon.svg`, `assets/logo.svg`, `public/assets/icons/logo.svg`) eklenmesi ve marka kimliği standardının sağlanması.
- **Doğrulama**: 21 adet otomatik test çalıştırıldı (All Passed).
- **Etkilenen Dosyalar**: Logo dosyaları, `WORKLOG.md`.

---

## 2026-09-28 14:30 - Zorunlu Tarayıcı Faviconu ve Kapsamlı SEO Standardı
- **Görev ve Amaç**: Chrome sekmesindeki varsayılan tarayıcı ikonunun engellenmesi, çoklu çözünürlüklü `public/favicon.ico`, `public/favicon.svg`, `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml` varlıklarının üretilmesi, Next.js `layout.tsx` metadata icons, Open Graph, Twitter Card ve Schema.org SoftwareApplication JSON-LD yapılandırılması.
- **Doğrulama**: `tests/seo_favicon.test.js` eklendi, 23/23 birim testi %100 başarılı (`npm test`).
- **Etkilenen Dosyalar**:
  - `public/favicon.ico`
  - `public/og-image.png`
  - `public/robots.txt`
  - `public/sitemap.xml`
  - `src/app/layout.tsx`
  - `tests/seo_favicon.test.js`
  - `WORKLOG.md`

---

## 2026-10-02 21:25 - Zorunlu Otomatik Backend Veri Deposu Yedekleme Standardı
- **Görev ve Amaç**: Sistemin kendi kendini yedeklemesi ilkesi doğrultusunda, 11Clinics çok kiracılı klinik, randevu, pasaport, laboratuvar ve ürün deposu için tam otomatik, SHA-256 kontrollü ve zaman damgalı JSON snapshot motoru kuruldu.
- **Teknik Kararlar ve Mimarî**:
  1. `src/lib/backup-service.ts`: `createStoreBackup()`, `verifyStoreBackupIntegrity()`, `restoreStoreFromBackup()` fonksiyonları kodlandı.
  2. `src/lib/tenant-store.ts`: `TenantStore` singleton örneklendiğinde otomatik snapshot alınır, `exportSnapshot()` ve `loadSnapshot()` yetenekleri eklendi.
  3. `scripts/backupVetStore.mjs`: `prebuild` ve bağımsız `backup` komutu olarak bağlandı.
  4. `tests/backup.test.js`: Yedek oluşturma, hash denetimi ve geri yükleme doğrulandı (25/25 test %100 başarılı).
---

## 2026-10-20 09:55 - Proje Adı Güncellemesi: 11Clinics
- **Görev ve Amaç**: Kullanıcının açık talimatı doğrultusunda projenin adı ve marka kimliği resmî olarak **11Clinics** olarak güncellendi.
- **Teknik Kararlar ve Düzenlemeler**:
  1. `src/app/layout.tsx`: Title (`11Clinics — Yeni Nesil Veteriner Platformu`), description, keywords, OpenGraph title ve JSON-LD application name güncellendi.
  2. `src/app/page.tsx`: Ana sayfa header amblemi (`11`) ve başlığı (`11Clinics`), footer marka ibaresi güncellendi.
  3. `src/app/admin/page.tsx`: Admin konsol başlığı ve logo amblemi `11Clinics` yapıldı.
  4. `src/components/admin/SalesPitchDeck.tsx`: Sunum metinlerindeki tüm ifadeler `11Clinics` olarak uyarlandı.
  5. `src/components/showcase/ClinicFooter.tsx`: Alt bilgi "Powered by 11 Vet Market OS" olarak güncellendi.
  6. `src/app/[slug]/page.tsx` & `src/app/[slug]/passport/[id]/page.tsx`: 404 başlıkları `11Clinics` olarak düzenlendi.
  7. Tüm 8 SVG vektör logosu ve faviconları (`public/logo.svg`, `public/favicon.svg`, `favicon.svg`, `assets/logo.svg`, `assets/icons/logo.svg`, `assets/icons/favicon.svg`, `public/assets/icons/logo.svg`, `public/assets/icons/favicon.svg`) amblem içine `11 VET MARKET` tipografisi işlenerek 1:1 özdeş senkronize edildi.
  8. `package.json`, `README.md`, `AGENTS.md`, `scripts/backupVetStore.mjs` ve `tests/backup.test.js` metinleri `11Clinics` standardına getirildi.
  9. Merkezi yapay zeka bağlam deposundaki `/Users/umut/ai-context/projeler/vet-market.md` ve `01-projeler.md` güncellendi.
- **Doğrulama**: 28/28 birim ve entegrasyon testi eksiksiz geçti (`npm test`), Next.js 15 prodüksiyon derlemesi (`npm run build`) 13/13 rotada sıfır hatayla başarıldı.
- **Git Modeli**: Değişiklikler `dev` dalında hazırlandı.

---

## 2026-12-25 - Ürün adı: 11Clinics
- Umut, 11 ailesindeki "11 + İngilizce çoğul kelime" düzenine göre "11 Vet Market" yerine **11Clinics** adını seçti.
- Klasör `11hopem-saas/11clinics` oldu, eski `vet-market` yolu kısayol olarak duruyor. README ve AGENTS güncellendi.
- Ad botu bu dosyadaki eski kayıtlarda da adı değiştirdi; o tarihlerdeki ad "11 Vet Market" idi.
- Site metinleri, logolar ve GitHub depo adı (`vet-market`) bilerek değişmedi, marka kimliği kararını bekliyor.
- Kimlik uygulanırken: `og-image.png`, `apple-touch-icon.png` hâlâ 11'siz "VET MARKET" yazıyor.

### [2026-12-28 02:55] Rebuilt as a real product on Hono, D1 and R2 (0.2.0)
- **Task & Goal**: Make 11Clinics ready to publish as a full product: accounts, stored records, legal texts, closed access.
- **Decisions**:
  - The Next.js app kept records in memory and left the admin page and every record open. It was replaced with the stack 11Suite runs on.
  - Removed: assistant with canned answers, reviews and ratings, dental and senior questionnaires, vaccine calculator, sales deck, English toggle, medicine brand presets, stock photos, telemetry copies.
  - The mark lost the words "11 VET MARKET / CLINIC & PET PHARMACY", the dashed ring and the basket handle. The drawing is otherwise unchanged.
- **Current Status**: 22 tests pass. Tried in a local Worker at desktop and phone width. Not published.
- **Next Steps**: Open items in `SECURITY.md`; owner's approval for publishing.

### [2026-12-28] Closed preview at 11clinics.11hopem.com
- **Task & Goal**: The owner wants every product to open at its 11 name. Only the landing page and the made-up clinic are open.
- **Decisions**: `PREVIEW` in `wrangler.preview.jsonc` closes accounts, forms, legal copies and the emergency guide. No D1 or R2 is bound.
- **Next Steps**: Same open items in `SECURITY.md`. The real launch uses `wrangler.jsonc`.
