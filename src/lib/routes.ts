import { aiCreator, programs, type Program, type ProgramId, type Teacher } from "@/content/site";
import type { Guide } from "@/content/guides";

/**
 * Saytın URL-ləri bir yerdə (Faza 2: kurs səhifələri).
 * Komponentlər, sitemap və structured data URL-i buradan alır.
 */

export const homePath = "/";

export function programPath(program: Pick<Program, "slug">): string {
  return `/${program.slug}`;
}

export function programById(id: ProgramId): Program {
  const program = programs.find((p) => p.id === id);
  if (!program) throw new Error(`Proqram tapılmadı: ${id}`);
  return program;
}

export const aiCreatorPath = aiCreator.pagePath;

/** Sitemap və llms.txt üçün bütün kurs səhifələri. */
export const coursePaths: string[] = [
  ...programs.map(programPath),
  aiCreatorPath,
];

/** Bələdçi (Faza 3): index və yazılar. */
export const guidesPath = "/beledci";

export function guidePath(guide: Pick<Guide, "slug">): string {
  return `${guidesPath}/${guide.slug}`;
}

/** Müəllim səhifələri (Faza 3): /muellimler/<slug>. Index yoxdur; siyahı ana səhifədə #muellimler. */
export const teachersAnchorPath = "/#muellimler";

export function teacherPath(teacher: Pick<Teacher, "slug">): string {
  return `/muellimler/${teacher.slug}`;
}
