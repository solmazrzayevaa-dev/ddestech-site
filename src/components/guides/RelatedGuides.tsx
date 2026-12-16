import Link from "next/link";
import { Container, Panel, SectionLabel } from "@/components/ui";
import { guidesPage } from "@/content/site";
import { guidesForCourse, type CourseRef } from "@/lib/guides";
import { guidePath } from "@/lib/routes";

/** Kurs səhifələrində "Faydalı yazılar": bu kursa bağlı bələdçilər; yoxdursa heç nə render olunmur. */
export function RelatedGuides({ course }: { course: CourseRef }) {
  const items = guidesForCourse(course);
  if (items.length === 0) return null;

  return (
    <Panel tone="bg" className="py-[clamp(40px,5vw,72px)]">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <SectionLabel>{guidesPage.relatedGuidesSection.label}</SectionLabel>
          <h2 className="text-web-h2-m lg:text-web-h2 m-0">
            {guidesPage.relatedGuidesSection.heading}
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3 p-0">
          {items.map((g) => (
            <li key={g.slug}>
              <Link
                href={guidePath(g)}
                className="bg-paper shadow-card hover:shadow-float rounded-mosaic text-ink flex items-center justify-between gap-3 p-4 text-[17px] font-semibold no-underline transition-shadow"
              >
                <span>{g.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Panel>
  );
}
