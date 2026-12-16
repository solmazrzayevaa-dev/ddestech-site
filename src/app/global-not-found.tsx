import type { Metadata } from "next";
import { azFontClassName } from "@/lib/fonts";
import "./globals.css";

/**
 * Global 404 (`experimental.globalNotFound`, next.config.ts). Saytda iki root layout var
 * (`(az)` və `ru`), uyğunsuz URL-lər üçün ortaq layout yoxdur — bu fayl tam HTML qaytarır.
 * Dil: AZ (saytın əsas dili); rus mətni altda əlavədir. Status 404 qalır, `noindex` avtomatikdir.
 */
export const metadata: Metadata = {
  title: "404 — Səhifə tapılmadı | DesTech",
};

export default function GlobalNotFound() {
  return (
    <html lang="az" className={azFontClassName}>
      <body className="flex min-h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="m-0 text-[clamp(32px,5vw,56px)] leading-[1.05] font-semibold tracking-[-0.04em]">
          Səhifə tapılmadı
        </h1>
        <p className="text-web-text-muted m-0 text-lg">
          Axtardığın ünvan mövcud deyil və ya köçürülüb.
        </p>
        {/* Tam sənəd 404-dür (layout/router yoxdur): adi <a> ilə tam yükləmə. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className="rounded-pill bg-ink text-paper inline-flex h-12 items-center px-6 text-[15px] font-bold no-underline"
        >
          Ana səhifəyə qayıt
        </a>
        <p lang="ru" className="text-web-text-muted m-0 mt-4 text-sm">
          Страница не найдена ·{" "}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="text-ink underline underline-offset-4">
            На главную (на азербайджанском)
          </a>
        </p>
      </body>
    </html>
  );
}
