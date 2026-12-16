import { aiCreator, programs, type Program, type ProgramId } from "@/content/site";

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

export function programBySlug(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export const aiCreatorPath = aiCreator.pagePath;

/** Sitemap və llms.txt üçün bütün kurs səhifələri. */
export const coursePaths: string[] = [
  ...programs.map(programPath),
  aiCreatorPath,
];
