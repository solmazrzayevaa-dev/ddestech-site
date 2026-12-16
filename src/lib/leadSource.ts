import { leadSource } from "@/content/site";

/**
 * Lead mənbəyi ölçməsi: "Bizi haradan tapdınız?" + first-touch atribusiya.
 * Heç bir cookie və şəxsi məlumat yoxdur — yalnız sessionStorage.
 */

export const HEARD_FROM_VALUES: string[] = leadSource.options.map((o) => o.value);

/** Cədvəllərə sonradan əlavə olunan sütunlar (bax: migrations/0003_lead_source.sql). */
export const LEAD_SOURCE_FIELDS = [
  "heard_from",
  "referrer_host",
  "landing_path",
] as const;

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer_host: string;
  landing_path: string;
};

const STORAGE_KEY = "destech:first-touch";

/* ───────────────────────── Normallaşdırma (server + klient) ───────────────────────── */

export function normalizeHeardFrom(raw: unknown): string {
  const value = String(raw ?? "").trim();
  return HEARD_FROM_VALUES.includes(value) ? value : "";
}

/** Hostname formasına uyğun deyilsə boş qaytarır; ≤ 100 simvol. */
export function normalizeReferrerHost(raw: unknown): string {
  const value = String(raw ?? "").trim().toLowerCase();
  if (!value || value.length > 100) return "";
  return /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/.test(value) ? value : "";
}

/** "/" ilə başlamalıdır, "//" ilə yox; ≤ 200 simvol. Query/hash atılır. */
export function normalizeLandingPath(raw: unknown): string {
  const value = String(raw ?? "").trim().split(/[?#]/)[0];
  if (!value.startsWith("/") || value.startsWith("//")) return "";
  if (/[\u0000-\u001f\s]/.test(value)) return "";
  return value.slice(0, 200);
}

/* ───────────────────────── Fallback (bilinməyən sütun) ───────────────────────── */

/**
 * PostgREST cavabı "sütun yoxdur" xətasıdır? PGRST204 ("Could not find the
 * 'x' column ...") və ya Postgres 42703 (undefined_column). Sütun mövcuddur,
 * amma anon-a grant verilməyibsə 42501 gəlir — o da "SQL hələ tam işləməyib"
 * deməkdir və yenə sətirdən yeni sahələri çıxarıb təkrar yoxlayırıq.
 */
export function isMissingColumnError(status: number, body: string): boolean {
  if (status < 400) return false;
  let code = "";
  try {
    code = String((JSON.parse(body) as { code?: unknown }).code ?? "");
  } catch {
    /* JSON deyil — mətndən axtarırıq */
  }
  if (code === "PGRST204" || code === "42703" || code === "42501") return true;
  return /PGRST204|42703|Could not find the '[^']+' column/i.test(body);
}

/** Yeni sütunları (və lazım olsa əlavələri) obyektdən çıxarır — fallback təkrarı üçün. */
export function withoutLeadSourceFields(
  row: object,
  extra: readonly string[] = [],
): Record<string, unknown> {
  const drop = new Set<string>([...LEAD_SOURCE_FIELDS, ...extra]);
  return Object.fromEntries(Object.entries(row).filter(([k]) => !drop.has(k)));
}

/* ───────────────────────── First-touch (yalnız brauzer) ───────────────────────── */

function readUrlUtm() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: (params.get("utm_source") ?? "").slice(0, 120),
    utm_medium: (params.get("utm_medium") ?? "").slice(0, 120),
    utm_campaign: (params.get("utm_campaign") ?? "").slice(0, 120),
  };
}

function externalReferrerHost(): string {
  try {
    if (!document.referrer) return "";
    const host = new URL(document.referrer).hostname;
    return host === window.location.hostname ? "" : normalizeReferrerHost(host);
  } catch {
    return "";
  }
}

function readStored(): Attribution | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<Attribution>;
    return {
      utm_source: String(data.utm_source ?? "").slice(0, 120),
      utm_medium: String(data.utm_medium ?? "").slice(0, 120),
      utm_campaign: String(data.utm_campaign ?? "").slice(0, 120),
      referrer_host: normalizeReferrerHost(data.referrer_host),
      landing_path: normalizeLandingPath(data.landing_path),
    };
  } catch {
    return null;
  }
}

/** Sessiyanın ilk səhifə baxışında bir dəfə yazır; sonrakı çağırışlar heç nə etmir. */
export function captureFirstTouch(): Attribution {
  const existing = readStored();
  if (existing) return existing;

  const fresh: Attribution = {
    ...readUrlUtm(),
    referrer_host: externalReferrerHost(),
    landing_path: normalizeLandingPath(window.location.pathname),
  };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    /* storage bağlıdır — dəyərlər yenə də qaytarılır, saxlanmır */
  }
  return fresh;
}

/**
 * Formun göndərəcəyi atribusiya: utm_* cari URL-də varsa o, yoxsa
 * saxlanmış first-touch; referrer_host və landing_path first-touch-dan.
 */
export function getAttribution(): Attribution {
  const first = captureFirstTouch();
  const current = readUrlUtm();
  return {
    utm_source: current.utm_source || first.utm_source,
    utm_medium: current.utm_medium || first.utm_medium,
    utm_campaign: current.utm_campaign || first.utm_campaign,
    referrer_host: first.referrer_host,
    landing_path: first.landing_path,
  };
}
