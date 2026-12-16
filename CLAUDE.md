# DesTech — sayt

DesTech Academy (Bakı) üçün marketing saytı: landing və kurs səhifələri. Məqsəd: proqramları göstərmək və müraciət toplamaq.

## Əhatə (Faza 2: kurs səhifələri)
- Səhifələr: `/` (landing), `/qrafik-dizayn-kursu`, `/motion-dizayn-kursu`, `/ux-ui-dizayn-kursu`, `/ai-creator`, `/ai-plan`. URL-lər `src/lib/routes.ts`-dən; slug-lar `site.ts`-də (`programs[].slug`, `aiCreator.pagePath`). Hər proqramın öz statik qovluğu var (`src/app/(az)/<slug>/page.tsx` → `ProgramCoursePage`); dinamik `[program]` route-u istifadə etmə (soft 404 verir). Slug dəyişsə qovluğu da dəyiş və köhnə URL üçün redirect qoy.
- Ana səhifə bölmələri (ardıcıllıqla, anchor-larla): Hero `#top` → Bəyanat + loqolar → AI Creator banneri `#ai-creator` → Proqramlar `#proqramlar` → Necə oxuyursan `#haqqimizda` → Tələbə işləri `#isler` → Müəllimlər `#muellimler` → Rəylər `#reyler` → Community `#community` → FAQ `#faq` → Müraciət `#muraciet` → Footer.
- Proqram kartında "Ətraflı" → kursun öz səhifəsinə keçid (drawer yoxdur).
- AI Creator banneri → `/ai-creator` səhifəsi; qeydiyyat formu həmin səhifədə `#qeydiyyat` bölməsindədir (modal yoxdur). Köhnə `/#ai-creator-qeydiyyat` linkləri `/ai-creator#qeydiyyat`-a yönləndirilir.
- Naviqasiya linkləri mütləq yoldur (`/#proqramlar`), ki kurs səhifələrində də işləsin.
- Hər kurs səhifəsində: öz `metadata`-sı (title, description, canonical), Course + BreadcrumbList + FAQPage JSON-LD (`src/lib/structuredData.ts`). Yeni səhifə → `sitemap.ts` (kurs səhifələri `localeRoutes.ts → courseTwins`-dən gəlir) və `src/app/llms.txt/route.ts`.

## Rus versiyası (yalnız 4 kurs səhifəsi)
- Əhatə: YALNIZ bu 4 səhifənin rusca əkizi var: `/qrafik-dizayn-kursu` ↔ `/ru/kurs-graficheskogo-dizajna`, `/motion-dizayn-kursu` ↔ `/ru/kurs-motion-dizajna`, `/ux-ui-dizayn-kursu` ↔ `/ru/kurs-ux-ui-dizajna`, `/ai-creator` ↔ `/ru/ai-creator`. Ana səhifə, `/ai-plan`, bələdçi və müəllim səhifələri yalnız Azərbaycan dilindədir (RU səhifələrində "Faydalı yazılar" bloku, AI planı bloku və müəllim linkləri YOXDUR). `/ru` özü və naməlum `/ru/*` → 404.
- Məzmun: `src/content/site.ru.ts` (rus mətnləri; tiplər `Widen<typeof …>` ilə `site.ts`-ə bağlıdır — AZ-da olan açar RU-da çatışmasa tip xətası çıxır). `src/content/locale.ts` → `getContent(locale)` (YALNIZ server komponentləri və səhifə faylları üçün); klient komponentləri (`Header`, `Apply`, `Faq`, `Teachers`, `AiCreatorRegistration`) mətni `copy` prop-u ilə alır (default AZ), ki iki dil klient bundle-ına birlikdə düşməsin. Komponentlər `locale: "az" | "ru"` prop-u qəbul edir (default `"az"`).
- **Qayda: kursun faktı (müddət, qiymət, modul, format, ünvan, müəllim, FAQ) dəyişəndə HƏM `site.ts`, HƏM `site.ru.ts` yenilənməlidir.** Qiymət `aiCreatorPrice.ts`-dən gəlir (ortaqdır). `formOption` dəyərləri və `leadSource` `value`-ları RU-da da Azərbaycan dəyəridir (baza ardıcıllığı üçün DƏYİŞMƏ); yalnız etiketlər rusca. `llms.txt`-dəki "## На русском" bölməsi `site.ru.ts`-dən avtomatik yığılır.
- URL-lər: RU slug-lar `site.ru.ts` → `programs[].slug`; AZ↔RU cütü və hreflang `src/lib/localeRoutes.ts`-dədir (`courseAlternates`, `courseTwins`). Hər səhifədə `alternates.languages` = `{az, ru, x-default: AZ}` və canonical öz URL-i; `sitemap.ts` hər iki əkizə `alternates.languages` yazır. RU statik qovluqlar `src/app/ru/<slug>/page.tsx` (dinamik segment YOX, bax Faza 2).
- `<html lang>` və root layout: iki root layout var. `src/app/(az)/layout.tsx` (`lang="az"`: `/`, kurs səhifələri, `/ai-creator`, `/ai-plan`, `/beledci`, `/muellimler`) və `src/app/ru/layout.tsx` (`lang="ru"`). `src/app/layout.tsx` YOXDUR. İkisi də `RootDocument` (`components/layout/RootDocument.tsx`: Analytics, FirstTouch, Organization JSON-LD) və `lib/fonts.ts` / `lib/rootMetadata.ts`-i paylaşır. Yeni AZ səhifə → `src/app/(az)/` altında; `globals.css`, `sitemap.ts`, `robots.ts`, `icon.tsx`, `llms.txt/`, `api/`, `actions.ts` `src/app/`-də qalır. Root layout-lar arası keçid tam səhifə yükləməsidir (AZ ↔ RU keçidləri adi `<a>`).
- Uyğunsuz URL-lər (`/yoxdur`, `/ru/yoxdur`) üçün tək root layout olmadığından `experimental.globalNotFound` (next.config.ts) + `src/app/global-not-found.tsx` (404 status, `lang="az"`, qısa rusca sətir) işlədilir. `/beledci/yoxdur` yenə `proxy.ts` rewrite ilə 404 verir.
- Şrift: Plus Jakarta Sans-ın Google Fonts-da əsas kirili yoxdur (yalnız `cyrillic-ext`). RU layout `--font-sans`-ı inline yenidən təyin edir: Plus Jakarta (latın) + Manrope (kiril, `lib/fonts.ts → manropeCyrillic`). `globals.css` dəyişmir.
- Formlar: Müraciət formu gizli `locale` sahəsi göndərir (yalnız `"ru"` qəbul olunur, qalanı `"az"`); Server Action mesajları `leadMessages`-dən (`site.ts` / `site.ru.ts`) seçir. Qeydiyyat formu (`AiCreatorRegistration`) `copy` prop-u ilə rus mətni alır. Baza sxemi dəyişməyib.
- Nav: RU Header-də loqo → `/`, 4 RU səhifəyə link, "AZ" dil keçidi; AZ kurs səhifələrində kiçik "RU" keçidi (`components/layout/localeChrome.ts`). Footer RU-da 4 RU səhifə + "Главная (AZ)".

## Bələdçi (Faza 3)
- Müəllim səhifələri: `/muellimler/solmaz-rzayeva`, `/muellimler/resad-ehmed` (statik qovluqlar `src/app/(az)/muellimler/<slug>/page.tsx` → `TeacherPage`; index yoxdur, siyahı ana səhifədə `#muellimler`, breadcrumb "Müəllimlər" → `/#muellimler`). URL `routes.ts` → `teacherPath`. Müəllim → kurs əlaqəsi `site.ts` → `teachers[].programs` (`slug`, `bio` də orada): kurs səhifələrində Teachers bloku yalnız həmin proqramın müəllimlərini göstərir, Course JSON-LD `hasCourseInstance.instructor` buradan gəlir; AI Creator-da müəllim göstərilmir. Yeni müəllim → `site.ts` + yeni qovluq + `llms.txt` sətri (sitemap avtomatik). "#" sosial linklər yeni səhifələrdə göstərilmir və `sameAs`-a düşmür.
- Yazılar `src/content/guides.ts`-dədir (`Guide` tipi; komponentə yazma). Route-lar: `/beledci` (index) və `/beledci/<slug>` (`src/app/(az)/beledci/[slug]/page.tsx`, `generateStaticParams` ilə tam statik). URL-lər `routes.ts` (`guidesPath`, `guidePath`); etiketlər `site.ts` → `guidesPage`; komponentlər `src/components/guides/*`.
- Naməlum slug HTTP 404 qaytarmalıdır: `cacheComponents` ilə `dynamicParams = false` build-i sındırır, `notFound()` isə soft 404 (200) verir. Həll: `src/proxy.ts` `/beledci/*` üçün slug-ı `guides.ts` siyahısına baxır, tanınmayanı mövcud olmayan yola rewrite edir → Next 404 statusu ilə 404 səhifəsini göstərir. Yeni yazı əlavə etmək üçün yalnız `guides.ts`-ə yaz (proxy, sitemap, llms.txt, "Faydalı yazılar" avtomatik götürür).
- `/llms.txt` indi route handler-dir (`src/app/llms.txt/route.ts`, statik): köhnə mətn orada saxlanılır, "## Bələdçi" bölməsi `guides.ts`-dən yığılır. `public/llms.txt` YOXDUR (konflikt etməsin). Proqram/FAQ faktları dəyişəndə həmin faylı əl ilə yenilə. "## На русском" bölməsi (Bələdçi ilə "## Optional" arasında) `site.ru.ts`-dən yığılır.
- Hər yazıda Article + BreadcrumbList (3 pillə) + FAQPage (faq varsa) JSON-LD; kurs səhifələrində və `/ai-creator`-da `relatedCourses`-a görə "Faydalı yazılar" bloku (yazı yoxdursa görünmür).

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Statik səhifə; məzmun `src/content/site.ts` faylındadır (CMS yoxdur)
- Müraciət formu → Server Action → Supabase `website_leads` cədvəli (həm sayt, həm platform layihəsinə yazılır)
- AI Creator qeydiyyatı → brauzerdən birbaşa Supabase `ai_creator_registrations` cədvəlinə (anon açar + RLS, yalnız `insert`)
- Lead mənbəyi: hər iki formada könüllü "Bizi haradan tapdınız?" select-i (`site.ts` → `leadSource`, dəyərlər `google|ai|instagram|facebook|friend|other`) + first-touch atribusiya (`src/lib/leadSource.ts`, `FirstTouch` kökdə sessionStorage-ə yazır: utm_*, xarici referrer host, giriş yolu; cookie yoxdur). Formlar `utm_*` (cari URL, yoxdursa first-touch) + `heard_from`, `referrer_host`, `landing_path` göndərir; `trackLead(program, heardFrom)` GA4-ə `heard_from` ötürür.
- Yeni sütunlar: `website_leads` → `heard_from`, `referrer_host`, `landing_path`; `ai_creator_registrations` → bunlar + `utm_source`, `utm_medium`, `utm_campaign` (+ anon üçün sütun-səviyyəli `grant insert`). SQL: `supabase/migrations/0003_lead_source.sql` (eyni blok `APPLY-TO-PLATFORM.sql`-in sonundadır). Sahibi onu Supabase SQL Editor-da işə salmalıdır: sayt layihəsində və platform layihəsində (hər ikisi, çünki `website_leads` ikisinə yazılır; qeydiyyat cədvəli yalnız `NEXT_PUBLIC_SUPABASE_URL`-un göstərdiyi layihədə lazımdır).
- Fallback: SQL işə salınmayıbsa insert PGRST204 / 42703 (və ya sütun grant-ı yoxdursa 42501) qaytarır — kod həmin 3 (qeydiyyatda 6) sahəni çıxarıb BİR DƏFƏ təkrar yazır, lead itmir (`isMissingColumnError`, `withoutLeadSourceFields`). Apply: `console.warn` serverdə; qeydiyyat: səssiz. Server tərəfdə `heard_from` siyahıdan, `referrer_host` ≤100 simvol hostname, `landing_path` ≤200 simvol və "/" ilə başlayan olmalıdır. SQL-dən sonra bu sütunlar avtomatik dolur. 0002 təkbaşına yenidən işə salınsa `revoke all` yeni grant-ları silir — 0003-ü də təkrar işə sal.
- Deploy: Vercel

## Dizayn mənbəyi
- `design/landing-reference.html` — təsdiqlənmiş dizayn. Vizual referansdır: struktur, ölçülər, rənglər, effektlər buradan götürülür. Kodu birbaşa kopyalama — React komponentlərinə çevir.
- `design/tokens.json` — DesTech dizayn sistemi tokenləri. Tailwind theme-ə bunlardan köçür (`web-*`, `glass-*`, `shadow-*`, `radius-*`). Sosial media tokenlərini (`post-*`, `format-*`, 26–128px ölçülər) vebdə İSTİFADƏ ETMƏ.
- `design/web-guidelines.md` — veb qaydaları (glass, kölgə, tipoqrafiya, grid, etmə siyahısı).

## Dizayn qaydaları (qısa)
- Fon `#f4f2ee`, alternativ `#ebe8e1`, mətn `#151228`, köməkçi `#5a566e`, iki tonlu başlığın sakit hissəsi `#8a8698` (yalnız 36px+).
- Əsas CTA: `#e5358c` (bright pink), ağ mətn 16px bold. Lime `#d6e04a` üzərində yalnız tünd mətn.
- Şriftlər: Plus Jakarta Sans (400–800, başlıqlar 600, sıx hərf aralığı), Unbounded (yalnız rəqəm, tarix, wordmark). `next/font/google` ilə yüklə.
- Çərçivəli kanvas: panellər ekran kənarından 12px, radius 36px (mobil 24px).
- Glass yalnız foto və ya rəngli blok üzərində: `bg-white/60 backdrop-blur-xl` + 1px ağ kontur + daxili işıq kölgəsi. `backdrop-filter` olmayanda solid fallback.
- Nav: üzən glass pill, sticky, hero üzərində. Desktop-da link qrupu; ≤900px-də linklər gizlənir və hamburger görünür → tam ekran menyu (anchor linklər).
- Bütün mətnlər Azərbaycan dilində (4 kurs səhifəsinin rusca əkizi istisna: bax "Rus versiyası"). ə, ı, ş, ç, ğ, ö, ü, İ həmişə düzgün. `<html lang="az">` (RU səhifələrində `lang="ru"`).

## Kod qaydaları
- Hər bölmə ayrıca komponent: `src/components/sections/*`. Ortaq UI: `src/components/ui/*` (Button, Pill, GlassCard, CircleButton, SectionLabel).
- Məzmunu komponentə yazma — `src/content/site.ts`-dən oxu (proqramlar, müəllimlər, rəylər, FAQ, loqolar, əlaqə).
- Şəkillər `public/images/`, `next/image` ilə.
- Mobile-first. 375px, 768px, 1024px, 1440px-də yoxla.
- Əlçatanlıq: real `<button>` və `<a>`, fokus halqası görünür, şəkillərin alt mətni, drawer üçün fokus tələsi və Esc ilə bağlanma, `prefers-reduced-motion`.
- Yeni paket əlavə etməzdən əvvəl soruş.

## Əlaqə məlumatları
- Ünvan: Cəfərov Qardaşları 16, Bakı
- Telefon: 055 590 36 95 (`tel:+994555903695`)
- WhatsApp: https://wa.me/994555903695
- Instagram: https://instagram.com/destechcom
- WhatsApp community: [LINK GƏLƏCƏK]

## Açıq qalanlar
- Tələbə işləri: 7 real iş `public/images/works/`-dədir (`site.ts` → `workTiles`).
- Rəylər bölməsi qalır, amma gizlidir (`testimonialsSection.enabled: false`): mətnlər nümunədir. Real rəylər gələndə `testimonials`-ı əvəz et və `enabled: true` et.
- Məzunların işlədiyi şirkətlər (`statement.logos`) saytda qalır; hələlik adlar mətn kimi göstərilir, SVG loqolar gələndə əvəz olunur.
- Başlama və qeydiyyat tarixləri `site.ts`-də könüllü sahələrdir (`hero.nextGroup.startDate`, `programs[].next`, `apply.statusPill`); yalnız doldurulanda saytda görünür.
