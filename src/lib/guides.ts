import { guides, type Guide } from "@/content/guides";
import { guideSlugs } from "@/content/guideSlugs";
import { aiCreator, guidesPage, programPage, type ProgramId } from "@/content/site";
import { aiCreatorPath, programById, programPath } from "@/lib/routes";

/** Bələdçi yazıları üçün kiçik köməkçilər (məzmun `src/content/guides.ts`-dədir). */

/**
 * `guideSlugs.ts` (proxy üçün yüngül siyahı) `guides.ts` ilə eyni olmalıdır.
 * Fərq olsa modul yüklənəndə (build/dev) xəta atılır.
 */
if (
  guideSlugs.length !== guides.length ||
  guides.some((g) => !guideSlugs.includes(g.slug))
) {
  throw new Error(
    "src/content/guideSlugs.ts guides.ts ilə uyğun gəlmir: yeni yazının slug-ını hər iki faylda yenilə.",
  );
}

export type CourseRef = Guide["relatedCourses"][number];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

/** Ən yenisi birinci (yalnız datePublished-ə görə; eyni tarixdə massivdəki sıra qalır). */
export function sortedGuides(): Guide[] {
  return [...guides].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished),
  );
}

export function otherGuides(current: Guide): Guide[] {
  return sortedGuides().filter((g) => g.slug !== current.slug);
}

/** Verilmiş kursa bağlı yazılar (kurs səhifələrində "Faydalı yazılar"). */
export function guidesForCourse(id: CourseRef): Guide[] {
  return sortedGuides().filter((g) => g.relatedCourses.includes(id));
}

export function courseRefLink(id: CourseRef): { label: string; href: string } {
  if (id === aiCreator.id) return { label: aiCreator.title, href: aiCreatorPath };
  const program = programById(id as ProgramId);
  return {
    label: `${program.title} ${programPage.titleSuffix}`,
    href: programPath(program),
  };
}

/** Kursun öz formuna keçid: proqram səhifələrində `#muraciet`, AI Creator-da qeydiyyat. */
export function courseApplyHref(id: CourseRef): string {
  if (id === aiCreator.id) return aiCreator.registerHref;
  return `${programPath(programById(id as ProgramId))}#muraciet`;
}

/** Bütün yazıların ən yeni dəyişiklik tarixi (index üçün). */
export function newestDateModified(): string | undefined {
  return guides.map((g) => g.dateModified).sort().at(-1);
}

/** "2026-12-16" → "16 dekabr 2026". Intl-dən asılı deyil. */
export function formatAzDate(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return iso;
  const month = guidesPage.months[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}
