import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/layout/RootDocument";
import { site } from "@/content/site.ru";
import { ruFontClassName } from "@/lib/fonts";
import { sharedRootMetadata, sharedViewport } from "@/lib/rootMetadata";
import "../globals.css";

/**
 * RU root layout: `app/ru/layout.tsx` üstündə layout olmadığı üçün özü root-dur
 * (ayrı `<html lang="ru">`). Yalnız 4 kurs səhifəsi var; ana səhifə, /ai-plan, bələdçi və
 * müəllim səhifələri AZ-dır. Səhifələr öz title/description/canonical/hreflang-ını verir.
 *
 * Şrift: Plus Jakarta Sans-ın əsas kirili yoxdur — `--font-sans` bu elementdə kiril
 * fallback (Manrope) ilə yenidən təyin olunur (`globals.css`-ə toxunulmur).
 */

export const metadata: Metadata = {
  ...sharedRootMetadata,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
  },
};

export const viewport: Viewport = sharedViewport;

const fontStack: React.CSSProperties = {
  // Tailwind-in `font-sans`-ı və body `var(--font-sans)` oxuyur; inline dəyər :root-dakını əvəz edir.
  ["--font-sans" as string]:
    'var(--font-plus-jakarta), var(--font-cyrillic), "Segoe UI", system-ui, sans-serif',
};

export default function RuRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang={site.locale} className={ruFontClassName} style={fontStack}>
      {children}
    </RootDocument>
  );
}
