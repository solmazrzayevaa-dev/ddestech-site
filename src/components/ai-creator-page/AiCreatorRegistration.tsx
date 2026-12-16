"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui";
import { Check } from "@/components/ui/icons";
import { PriceRow } from "@/components/sections/AiCreatorParts";
import type { Copy } from "@/content/localeTypes";
import {
  aiCreator,
  aiCreatorPage,
  contact,
  leadSource,
  pageChrome,
} from "@/content/site";
import { trackLead } from "@/lib/analytics";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";
import { cn } from "@/lib/cn";
import { supabasePublishableKey, supabaseUrl } from "@/lib/env";
import {
  getAttribution,
  isMissingColumnError,
  normalizeHeardFrom,
  withoutLeadSourceFields,
} from "@/lib/leadSource";
import { homePath } from "@/lib/routes";

/**
 * AI Creator qeydiyyat bölməsi (`#qeydiyyat`) — əvvəllər modalın "Qeydiyyat"
 * tabı idi. Davranış eynidir: eyni sahələr, yoxlama, brauzerdən birbaşa
 * Supabase `ai_creator_registrations` (anon açar + RLS, yalnız insert),
 * uğur/xəta halları və analitika.
 */

const TABLE = "ai_creator_registrations";

/**
 * Mətnlər. Verilməsə Azərbaycan dili (`site.ts`); /ru/ai-creator serverdən rus mətnini
 * ötürür (iki dil klient bundle-ına birlikdə düşməsin). Bazaya yazılan sahələr dildən asılı deyil.
 */
export interface RegistrationCopy {
  registerId: string;
  title: string;
  form: Copy<typeof aiCreator.form>;
  errors: Copy<typeof aiCreator.errors>;
  summary: Copy<typeof aiCreator.summary>;
  success: Copy<typeof aiCreator.success>;
  leadSource: Copy<typeof leadSource>;
  homeLink: string;
  phoneLabel: string;
  phoneHref: string;
  perMonth: string;
}

const azCopy: RegistrationCopy = {
  registerId: aiCreator.registerId,
  title: aiCreator.title,
  form: aiCreator.form,
  errors: aiCreator.errors,
  summary: aiCreator.summary,
  success: aiCreator.success,
  leadSource,
  homeLink: aiCreatorPage.homeLink,
  phoneLabel: contact.phoneLabel,
  phoneHref: contact.phoneHref,
  perMonth: pageChrome.perMonth,
};

/**
 * İstifadəçiyə göstərməyə hazır, Azərbaycan dilində mesajı olan xəta.
 * Yalnız bunun mesajı ekrana çıxır; qalan hər şey (şəbəkə qırılması,
 * brauzerin `Load failed` TypeError-u) ümumi şəbəkə mesajına çevrilir.
 */
class FormError extends Error {}

type Field = "name" | "phone" | "fin" | "email" | "consent";
type Errors = Partial<Record<Field, string>>;

const emptyForm = {
  name: "",
  phone: "",
  fin: "",
  email: "",
  consent: false,
  heardFrom: "",
};

export function AiCreatorRegistration({
  copy = azCopy,
}: { copy?: RegistrationCopy } = {}) {
  const { errors: E, form: F, summary: S } = copy;
  const leadSource = copy.leadSource;
  const successRef = useRef<HTMLHeadingElement>(null);


  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ name: string; phone: string } | null>(
    null,
  );

  // Uğur ekranı açılanda ekran oxuyucu üçün fokus başlığa keçir.
  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);

  function update(field: Field, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Düzəldilən sahənin xətası dərhal itir.
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validate(): Errors {
    const next: Errors = {};

    if (form.name.trim().split(/\s+/).filter(Boolean).length < 2)
      next.name = E.name;
    if (form.phone.replace(/\D/g, "").length !== 9) next.phone = E.phone;
    if (!/^[A-Z0-9]{7}$/.test(form.fin)) next.fin = E.fin;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = E.email;
    if (!form.consent) next.consent = E.consent;

    return next;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");

    const found = validate();
    setErrors(found);
    const firstBad = (Object.keys(found) as Field[])[0];
    if (firstBad) {
      document
        .querySelector<HTMLElement>(`[data-ac-field="${firstBad}"]`)
        ?.focus();
      return;
    }

    if (!supabaseUrl || !supabasePublishableKey) {
      setFormError(E.notConnected);
      return;
    }

    const payload = {
      full_name: form.name.trim(),
      phone: `+994${form.phone.replace(/\D/g, "")}`,
      fin: form.fin,
      email: form.email.trim().toLowerCase(),
      consent: true,
    };

    // Lead mənbəyi — boş olanlar göndərilmir. Sütunlar bazada hələ yoxdursa
    // aşağıda sahələrsiz təkrar yazılır (bax: isMissingColumnError).
    const attribution = getAttribution();
    const source: Record<string, string> = {
      heard_from: normalizeHeardFrom(form.heardFrom),
      ...attribution,
    };
    const row: Record<string, unknown> = { ...payload };
    for (const [key, value] of Object.entries(source)) {
      if (value) row[key] = value;
    }

    setSubmitting(true);
    try {
      const send = (body: Record<string, unknown>) =>
        fetch(`${supabaseUrl}/rest/v1/${TABLE}`, {
          method: "POST",
          headers: {
            apikey: supabasePublishableKey,
            Authorization: `Bearer ${supabasePublishableKey}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(body),
        });

      let response = await send(row);

      // SQL (0003_lead_source.sql) hələ işə salınmayıbsa yeni sütunlar yoxdur
      // və ya anon-a grant verilməyib — qeydiyyat itməsin deyə sahələrsiz
      // BİR DƏFƏ təkrar göndəririk. İstifadəçiyə heç nə göstərilmir.
      if (
        !response.ok &&
        Object.keys(row).length > Object.keys(payload).length &&
        isMissingColumnError(response.status, await response.clone().text())
      ) {
        response = await send(withoutLeadSourceFields(row, [
          "utm_source",
          "utm_medium",
          "utm_campaign",
        ]));
      }

      if (!response.ok) {
        if (response.status === 409) throw new FormError(E.duplicateFin);
        // 401 və 403 fərqli səbəblərdir və onları eyni mesajla göstərmək
        // nasazlığı tapmağı çətinləşdirir: 401 = açar qəbul edilmir
        // (məs. köhnə legacy açar), 403 = açar düzgündür, RLS imkan vermir.
        if (response.status === 401) throw new FormError(E.badKey);
        if (response.status === 403) throw new FormError(E.closed);
        throw new FormError(E.generic);
      }

      setDone({ name: payload.full_name, phone: payload.phone });
      trackLead(copy.title, normalizeHeardFrom(form.heardFrom));
    } catch (error) {
      // `fetch` şəbəkə səviyyəsində sınanda `TypeError: Load failed` (Safari)
      // və ya `Failed to fetch` (Chrome) atır. Əvvəl bu mesaj olduğu kimi
      // ekrana çıxırdı — istifadəçi nə baş verdiyini bilmirdi. İndi yalnız
      // özümüzün yazdığımız mesajlar göstərilir.
      setFormError(
        error instanceof FormError ? error.message : E.network,
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id={copy.registerId}
      aria-labelledby="aiCreatorRegisterTitle"
      className="bg-web-bg-alt rounded-xl-m md:rounded-xl scroll-mt-[90px] py-[clamp(48px,7vw,96px)]"
    >
      <Container>
        <div>
          {done ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
              <span
                aria-hidden="true"
                className="bg-lime text-ink grid size-[88px] place-items-center rounded-full"
              >
                <Check size={40} />
              </span>
              <h2
                id="aiCreatorRegisterTitle"
                ref={successRef}
                tabIndex={-1}
                className="mt-2 mb-0 text-[34px] leading-[1.15] font-semibold tracking-[-0.04em]"
              >
                {copy.success.heading}
              </h2>
              <p className="text-web-text-muted m-0 max-w-[480px] text-base leading-[1.6]">
                {copy.success.text
                  .replace("{name}", done.name.split(/\s+/)[0])
                  .replace("{phone}", done.phone)}
              </p>
              <p className="text-ink m-0 font-semibold">
                {copy.success.priceLabel} {AI_CREATOR_PRICE_AZN} ₼ {copy.success.perMonth}
              </p>
              <Link
                href={homePath}
                className="rounded-pill border-web-border-strong text-ink inline-flex h-12 items-center border-[1.5px] bg-white px-[22px] text-[15px] font-semibold no-underline"
              >
                {copy.homeLink}
              </Link>
            </div>
          ) : (
            <div className="max-[859px]:grid-cols-1 grid grid-cols-[minmax(0,1fr)_320px] items-start gap-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-[18px]"
              >
                <div>
                  <h2
                    id="aiCreatorRegisterTitle"
                    className="m-0 text-[28px] leading-[1.15] font-semibold tracking-[-0.04em]">
                    {F.heading}
                  </h2>
                  <p className="text-web-text-muted mt-1.5 mb-0 text-[15px] leading-[1.5]">
                    {F.text}
                  </p>
                </div>

                <TextField
                  id="aiCreatorName"
                  field="name"
                  label={F.nameLabel}
                  placeholder={F.namePlaceholder}
                  autoComplete="name"
                  value={form.name}
                  error={errors.name}
                  onChange={(value) => update("name", value)}
                />

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="aiCreatorPhone"
                    className="text-sm font-semibold"
                  >
                    {F.phoneLabel}
                  </label>
                  <div
                    className={cn(
                      "rounded-sm flex h-[52px] items-center overflow-hidden border-[1.5px] bg-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink",
                      errors.phone
                        ? "border-web-error"
                        : "border-web-border-strong",
                    )}
                  >
                    <span className="border-web-border text-web-text-muted flex h-full items-center border-r pr-3 pl-4 font-semibold">
                      {F.phonePrefix}
                    </span>
                    <input
                      id="aiCreatorPhone"
                      data-ac-field="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder={F.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby="aiCreatorPhoneErr"
                      value={form.phone}
                      onChange={(event) =>
                        update(
                          "phone",
                          event.target.value.replace(/[^\d ]/g, "").slice(0, 13),
                        )
                      }
                      className="text-ink placeholder:text-web-text-soft h-full min-w-0 flex-1 border-0 bg-transparent px-3.5 text-base outline-none"
                    />
                  </div>
                  <FieldError id="aiCreatorPhoneErr" message={errors.phone} />
                </div>

                <div className="max-[859px]:grid-cols-1 grid grid-cols-2 gap-4">
                  <TextField
                    id="aiCreatorFin"
                    field="fin"
                    label={F.finLabel}
                    placeholder={F.finPlaceholder}
                    autoComplete="off"
                    maxLength={7}
                    value={form.fin}
                    error={errors.fin}
                    help={F.finHelp}
                    className="tracking-[0.08em] uppercase"
                    onChange={(value) =>
                      update(
                        "fin",
                        value
                          .toUpperCase()
                          .replace(/[^A-Z0-9]/g, "")
                          .slice(0, 7),
                      )
                    }
                  />
                  <TextField
                    id="aiCreatorEmail"
                    field="email"
                    label={F.emailLabel}
                    placeholder={F.emailPlaceholder}
                    autoComplete="email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    onChange={(value) => update("email", value)}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="aiCreatorHeard" className="text-sm font-semibold">
                    {leadSource.label}{" "}
                    <span className="text-web-text-muted font-medium">
                      {leadSource.optional}
                    </span>
                  </label>
                  <select
                    id="aiCreatorHeard"
                    name="heard_from"
                    value={form.heardFrom}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, heardFrom: event.target.value }))
                    }
                    className="rounded-sm text-ink border-web-border-strong h-[52px] w-full border-[1.5px] bg-white px-4 text-base focus:outline-2 focus:outline-offset-2 focus:outline-ink"
                  >
                    <option value="">{leadSource.placeholder}</option>
                    {leadSource.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-web-text-muted flex cursor-pointer items-start gap-2.5 text-sm leading-[1.45]">
                    <input
                      type="checkbox"
                      data-ac-field="consent"
                      checked={form.consent}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby="aiCreatorConsentErr"
                      onChange={(event) =>
                        update("consent", event.target.checked)
                      }
                      className="accent-web-cta m-0 size-5 flex-none"
                    />
                    {F.consent}
                  </label>
                  <FieldError
                    id="aiCreatorConsentErr"
                    message={errors.consent}
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="bg-web-error-bg text-web-error rounded-sm m-0 px-3.5 py-3 text-sm font-semibold"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-pill bg-web-cta hover:bg-web-cta-hover inline-flex h-14 items-center justify-center gap-3 border-0 px-[26px] text-[17px] font-bold text-white disabled:cursor-progress disabled:opacity-60"
                >
                  {submitting ? F.submittingLabel : F.submitLabel}
                </button>
              </form>

              {/* Xülasə */}
              <aside className="bg-cloud flex flex-col gap-[18px] rounded-[24px] p-6 text-sm">
                <div>
                  <div className="text-web-text-muted text-[13px] font-semibold">
                    {S.label}
                  </div>
                  <div className="mt-1.5 text-[22px] font-semibold tracking-[-0.03em]">
                    {S.title}
                  </div>
                  <div className="text-web-text-muted mt-1">{S.subtitle}</div>
                </div>
                <hr className="border-web-border m-0 h-px border-0 bg-current opacity-20" />
                <div>
                  <PriceRow
                    price={AI_CREATOR_PRICE_AZN}
                    size="md"
                    tone="on-light"
                    perMonth={copy.perMonth}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <SummaryRow label={S.monthlyRow} value={`${AI_CREATOR_PRICE_AZN} ₼`} />
                  <SummaryRow label={S.durationRow} value={S.durationValue} />
                  <SummaryRow label={S.paymentRow} value={S.paymentValue} />
                </div>
                <hr className="border-web-border m-0 h-px border-0 bg-current opacity-20" />
                <div className="text-web-text-muted flex flex-col gap-1.5">
                  <span>
                    {S.questionLabel}{" "}
                    <a
                      href={copy.phoneHref}
                      className="text-ink font-semibold"
                    >
                      {copy.phoneLabel}
                    </a>
                  </span>
                </div>
              </aside>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* ────────────────────── Kiçik köməkçi komponentlər ────────────────────── */

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span
      id={id}
      aria-live="polite"
      className="text-web-error text-[13px] font-semibold"
    >
      {message}
    </span>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-web-text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

type TextFieldProps = {
  id: string;
  field: Field;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  help?: string;
  type?: string;
  maxLength?: number;
  autoComplete?: string;
  className?: string;
  onChange: (value: string) => void;
};

function TextField({
  id,
  field,
  label,
  placeholder,
  value,
  error,
  help,
  type = "text",
  maxLength,
  autoComplete,
  className,
  onChange,
}: TextFieldProps) {
  const errId = `${id}Err`;
  const helpId = `${id}Help`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        data-ac-field={field}
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={cn(help && !error ? helpId : undefined, errId)}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "rounded-sm text-ink placeholder:text-web-text-soft h-[52px] w-full border-[1.5px] bg-white px-4 text-base focus:outline-2 focus:outline-offset-2 focus:outline-ink",
          error ? "border-web-error" : "border-web-border-strong",
          className,
        )}
      />
      {help && !error && (
        <span id={helpId} className="text-web-text-muted text-[13px]">
          {help}
        </span>
      )}
      <FieldError id={errId} message={error} />
    </div>
  );
}
