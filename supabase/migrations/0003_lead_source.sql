-- DesTech · Lead mənbəyi ölçməsi (Supabase → SQL Editor-da bir dəfə işə salın)
-- İdempotentdir: iki dəfə işə salmaq təhlükəsizdir.
--
-- Nə üçün: formlarda "Bizi haradan tapdınız?" sualı və first-touch atribusiya
-- (ilk giriş səhifəsi, xarici referrer host, utm_*) saxlanır. Bu SQL işə
-- salınana qədər sayt bu sahələrsiz yazır (lead itmir), sonra avtomatik
-- dolmağa başlayır.
--
-- Saytın müraciət formu iki bazaya yazır (sayt layihəsi + platform layihəsi) —
-- bu faylı HƏR İKİSİNDƏ işə salın (platformda APPLY-TO-PLATFORM.sql də eyni
-- blokları ehtiva edir).

-- ── 1. Müraciət formu: website_leads ───────────────────────────────────────
-- heard_from      → seçilən cavab: google | ai | instagram | facebook | friend | other
-- referrer_host   → sessiyanın ilk xarici referrer host-u (məs. chatgpt.com, google.com)
-- landing_path    → sessiyanın ilk açdığı səhifə (məs. /ux-ui-dizayn-kursu)
alter table public.website_leads add column if not exists heard_from    text;
alter table public.website_leads add column if not exists referrer_host text;
alter table public.website_leads add column if not exists landing_path  text;

-- ── 2. AI Creator qeydiyyatı: ai_creator_registrations ─────────────────────
-- Bu cədvəldə utm_* sütunları yox idi — onlar da əlavə olunur.
alter table public.ai_creator_registrations add column if not exists heard_from    text;
alter table public.ai_creator_registrations add column if not exists referrer_host text;
alter table public.ai_creator_registrations add column if not exists landing_path  text;
alter table public.ai_creator_registrations add column if not exists utm_source    text;
alter table public.ai_creator_registrations add column if not exists utm_medium    text;
alter table public.ai_creator_registrations add column if not exists utm_campaign  text;

-- anon üçün insert icazəsi SÜTUN səviyyəsindədir (bax: 0002) — yeni sütunlara
-- da grant verməsək brauzerdən yazma "permission denied" ilə rədd olunar.
-- RLS policy ("ai_creator_public_insert") DƏYİŞMİR; SELECT / UPDATE / DELETE
-- üçün anon-a hələ də heç nə verilmir.
grant insert (heard_from, referrer_host, landing_path, utm_source, utm_medium, utm_campaign)
  on public.ai_creator_registrations to anon;
