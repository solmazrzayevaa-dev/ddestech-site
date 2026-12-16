import { leadMessages, programs } from "@/content/site";
import type { Copy } from "@/content/localeTypes";
import {
  normalizeHeardFrom,
  normalizeLandingPath,
  normalizeReferrerHost,
} from "@/lib/leadSource";

/**
 * Müraciət formunun validasiyası və normallaşdırması.
 * Paketsiz — 5 sahə üçün sxem kitabxanası artıqlıq edərdi.
 */

export type LeadInput = {
  name: string;
  phone: string;
  email: string;
  program: string;
  message: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  /** Yeni sütunlar (0003_lead_source.sql) — SQL işləməyibsə insert-dən çıxarılır. */
  heard_from: string;
  referrer_host: string;
  landing_path: string;
};

export type FieldErrors = Partial<Record<"name" | "phone" | "email", string>>;

/** Formun geri qaytarılan dəyərləri — bax: `FormState.values`. */
export type LeadValues = Pick<
  LeadInput,
  "name" | "phone" | "email" | "program" | "message" | "heard_from"
>;

export const emptyValues: LeadValues = {
  name: "",
  phone: "",
  email: "",
  program: "",
  message: "",
  heard_from: "",
};

/** Server Action-ın forma qaytardığı nəticə. */
export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: FieldErrors;
  /**
   * React 19 Server Action-dan sonra formu avtomatik reset edir, ona görə
   * yazılanlar `defaultValue` vasitəsilə geri qaytarılır — xəta halında
   * istifadəçi hər şeyi yenidən yazmasın.
   */
  values: LeadValues;
};

export const initialFormState: FormState = {
  status: "idle",
  values: emptyValues,
};

/**
 * Telefonu +994XXXXXXXXX formasına gətirir.
 * İstifadəçi "055 590 36 95", "0555903695", "994555903695" və ya
 * "+994 55 590 36 95" yaza bilər — hamısı eyni nəticə verir.
 */
export function normalizePhone(raw: string): string {
  const digitsOnly = raw.replace(/[\s()\-.]/g, "");

  if (digitsOnly.startsWith("+994")) return digitsOnly;
  if (digitsOnly.startsWith("994")) return `+${digitsOnly}`;
  // Yerli format: 055... → +99455...
  if (digitsOnly.startsWith("0")) return `+994${digitsOnly.slice(1)}`;
  if (/^\d{9}$/.test(digitsOnly)) return `+994${digitsOnly}`;

  return digitsOnly;
}

const PHONE_PATTERN = /^\+994\d{9}$/;
// Sadə yoxlanış — tam RFC 5322 deyil, səhv yazılışı tutmaq üçün kifayətdir.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const VALID_PROGRAMS = new Set(programs.map((p) => p.formOption));

/** Server mesajları: default Azərbaycan dili; rus üçün `site.ru.ts → leadMessages` ötürülür. */
export type LeadMessages = Copy<typeof leadMessages>;

export function validateLead(
  formData: FormData,
  messages: LeadMessages = leadMessages,
): {
  errors: FieldErrors;
  lead: LeadInput;
} {
  const read = (key: string) => String(formData.get(key) ?? "").trim();

  const name = read("name");
  const phone = normalizePhone(read("phone"));
  const email = read("email");
  const programRaw = read("program");
  const message = read("message");

  const errors: FieldErrors = {};

  if (!name) {
    errors.name = messages.nameRequired;
  } else if (name.length > 120) {
    errors.name = messages.nameTooLong;
  }

  if (!read("phone")) {
    errors.phone = messages.phoneRequired;
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = messages.phoneFormat;
  }

  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  return {
    errors,
    lead: {
      name,
      phone,
      email,
      // Siyahıda olmayan dəyəri qəbul etmirik (select ilə oynanıla bilər)
      program: VALID_PROGRAMS.has(programRaw) ? programRaw : "",
      message: message.slice(0, 2000),
      utm_source: read("utm_source").slice(0, 120),
      utm_medium: read("utm_medium").slice(0, 120),
      utm_campaign: read("utm_campaign").slice(0, 120),
      heard_from: normalizeHeardFrom(read("heard_from")),
      referrer_host: normalizeReferrerHost(read("referrer_host")),
      landing_path: normalizeLandingPath(read("landing_path")),
    },
  };
}
