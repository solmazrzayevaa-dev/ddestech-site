import type { Metadata } from "next";
import type { Locale } from "@/content/localeTypes";
import type { ProgramId } from "@/content/site";
import { ruAiCreatorSlug, ruPrefix, programs as ruPrograms } from "@/content/site.ru";
import { aiCreatorPath, programById, programPath } from "@/lib/routes";

/**
 * Dilə görə URL-lər (yalnız 4 kurs səhifəsinin AZ ↔ RU əkiz cütü).
 * Server tərəfdə istifadə et (metadata, sitemap, llms.txt, səhifələr): rus məzmununu
 * import edir, ona görə klient komponentlərinə düşməməlidir.
 *
 * `routes.ts` dəyişmir: AZ URL-lər orada qalır.
 */

export type CourseId = ProgramId | "ai-creator";

export const courseIds: CourseId[] = [
  ...ruPrograms.map((p) => p.id),
  "ai-creator",
];

export function azCoursePath(id: CourseId): string {
  return id === "ai-creator" ? aiCreatorPath : programPath(programById(id));
}

export function ruCoursePath(id: CourseId): string {
  if (id === "ai-creator") return `${ruPrefix}/${ruAiCreatorSlug}`;
  const program = ruPrograms.find((p) => p.id === id);
  if (!program) throw new Error(`RU proqram tapılmadı: ${id}`);
  return `${ruPrefix}/${program.slug}`;
}

export function coursePathFor(id: CourseId, locale: Locale): string {
  return locale === "ru" ? ruCoursePath(id) : azCoursePath(id);
}

/** Bütün əkiz cütləri: sitemap və llms.txt üçün. */
export const courseTwins = courseIds.map((id) => ({
  id,
  az: azCoursePath(id),
  ru: ruCoursePath(id),
}));

/**
 * `<head>` alternates: canonical (öz URL-i) + hreflang cütü + x-default (AZ).
 * Nisbi yollar `metadataBase` ilə tam URL-ə çevrilir.
 */
export function courseAlternates(
  id: CourseId,
  locale: Locale,
): NonNullable<Metadata["alternates"]> {
  const az = azCoursePath(id);
  return {
    canonical: coursePathFor(id, locale),
    languages: {
      az,
      ru: ruCoursePath(id),
      "x-default": az,
    },
  };
}
