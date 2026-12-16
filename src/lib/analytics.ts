/**
 * Analitika hadisələri. Skriptlər yüklənməyibsə (ID təyin olunmayıb,
 * reklam bloklayıcı var) funksiyalar sakitcə heç nə etmir.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type ContactChannel = "whatsapp" | "instagram" | "phone" | "email";

/** Ziyarətçi əlaqə linkinə basanda — GA4 `contact` + Meta `Contact`. */
export function trackContact(channel: ContactChannel): void {
  if (typeof window === "undefined") return;

  window.gtag?.("event", "contact", { method: channel });
  window.fbq?.("track", "Contact", { content_name: channel });
}

/** Linkin ünvanından əlaqə kanalını tapır; əlaqə linki deyilsə `null`. */
export function contactChannelFromHref(href: string): ContactChannel | null {
  if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)/i.test(href)) return "whatsapp";
  if (/^(https?:)?\/\/(www\.)?(instagram\.com|ig\.me)/i.test(href)) return "instagram";
  if (/^tel:/i.test(href)) return "phone";
  if (/^mailto:/i.test(href)) return "email";
  return null;
}

/** Müraciət uğurla göndəriləndə — GA4 `generate_lead` + Meta `Lead`. */
export function trackLead(program?: string, heardFrom?: string): void {
  if (typeof window === "undefined") return;

  window.gtag?.("event", "generate_lead", {
    form_name: "muraciet",
    program: program || undefined,
    heard_from: heardFrom || undefined,
  });

  window.fbq?.("track", "Lead", {
    content_name: program || "Müraciət formu",
  });
}
