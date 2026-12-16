import { guides, type Guide } from "@/content/guides";
import { aiCreator, guidesPage, programPage, type ProgramId } from "@/content/site";
import { aiCreatorPath, programById, programPath } from "@/lib/routes";

/** Bələdçi yazıları üçün kiçik köməkçilər (məzmun `src/content/guides.ts`-dədir). */

export type CourseRef = Guide["relatedCourses"][number];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

/** Ən yenisi birinci (dateModified → datePublished). */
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
