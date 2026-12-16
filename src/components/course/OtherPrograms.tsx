import Link from "next/link";
import { Container, Panel, SectionLabel } from "@/components/ui";
import { aiCreator, otherProgramsSection, programs, type Program } from "@/content/site";
import { aiCreatorPath, programPath } from "@/lib/routes";

const linkClass =
  "bg-paper shadow-card hover:shadow-float rounded-mosaic text-ink flex items-center justify-between gap-3 p-4 text-[17px] font-semibold no-underline transition-shadow";

/** "Digər proqramlar": qalan iki kurs + AI Creator səhifəsi. */
export function OtherPrograms({ current }: { current: Program }) {
  const others = programs.filter((p) => p.id !== current.id);

  return (
    <Panel tone="alt" className="py-[clamp(40px,5vw,72px)]">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <SectionLabel>{otherProgramsSection.label}</SectionLabel>
          <h2 className="text-web-h2-m lg:text-web-h2 m-0">{otherProgramsSection.heading}</h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3 p-0">
          {others.map((p) => (
            <li key={p.id}>
              <Link href={programPath(p)} className={linkClass}>
                <span>
                  {p.title} {otherProgramsSection.linkSuffix}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={aiCreatorPath} className={linkClass}>
              <span>{aiCreator.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </Container>
    </Panel>
  );
}
