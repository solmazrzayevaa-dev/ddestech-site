import {
  Manrope,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Unbounded,
} from "next/font/google";

/**
 * Şriftlər iki root layout-da (`(az)/layout.tsx`, `ru/layout.tsx`) ortaqdır.
 * `next/font` yükləyiciləri modul səviyyəsində çağırılmalıdır — ona görə ayrı fayldadır.
 */

/* Əsas şrift — başlıq və mətn (variable 200–800) */
export const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

/* AI Creator banneri: italic vurğu sözü (yalnız 700 italic) */
export const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["700"],
  display: "swap",
});

/* Yalnız rəqəm, tarix və footer wordmark-ı üçün */
export const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Rus səhifələri üçün kiril fallback. Plus Jakarta Sans-ın Google Fonts-da yalnız
 * `cyrillic-ext` subset-i var (əsas kiril hərfləri U+0410–044F YOXDUR), ona görə
 * rus mətni sistem şriftinə düşərdi. Manrope oxşar həndəsi qrotesk-dir və əsas
 * kirili əhatə edir. Yalnız kiril subset-ləri yüklənir; latın hərfləri Plus Jakarta-da qalır.
 */
export const manropeCyrillic = Manrope({
  variable: "--font-cyrillic",
  subsets: ["cyrillic", "cyrillic-ext"],
  display: "swap",
});

/** AZ `<html>` class-ı (əvvəlki layout ilə eyni sıra). */
export const azFontClassName = `${plusJakarta.variable} ${unbounded.variable} ${playfair.variable} h-full`;

/** RU `<html>` class-ı: eyni + kiril fallback dəyişəni. */
export const ruFontClassName = `${plusJakarta.variable} ${unbounded.variable} ${playfair.variable} ${manropeCyrillic.variable} h-full`;
