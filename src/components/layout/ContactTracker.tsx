"use client";

import { useEffect } from "react";
import { contactChannelFromHref, trackContact } from "@/lib/analytics";

/**
 * Səhifədəki bütün WhatsApp, Instagram, telefon və e-poçt linklərinə
 * basılmasını bir yerdən izləyir (Meta `Contact`, GA4 `contact`).
 * Hər linkə ayrıca onClick yazmağa ehtiyac qalmır — yeni əlaqə linki
 * əlavə olunsa avtomatik sayılır. Heç nə render etmir.
 */
export function ContactTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]");
      if (!link) return;
      const channel = contactChannelFromHref(link.getAttribute("href") ?? "");
      if (channel) trackContact(channel);
    }

    // capture: link yeni tabda açılsa və ya naviqasiya olsa belə hadisə tutulur
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
