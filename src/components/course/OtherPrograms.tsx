import Link from "next/link";
import { Container, Panel, SectionLabel } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import { aiCreator, type Program } from "@/content/site";
import { coursePathFor } from "@/lib/localeRoutes";

const linkClass =
  "bg-paper shadow-card hover:shadow-float rounded-mosaic text-ink flex items-center justify-between gap-3 p-4 text-[17px] font-semibold no-underline transition-shadow";

/**
 * "Digər proqramlar": kurs səhifəsində qalan iki kurs + AI Creator;
 * `current="ai-creator"` olanda üç proqram səhifəsi (AI Creator özü siyahıda yoxdur).
 */
export function OtherPrograms({
  current,
  locale = "az",
}: {
  current: Program | typeof aiCreator.id;
  locale?: Locale;
}) {
  const { programs, otherProgramsSection, courseHeading, aiCreator: ac } =
    getContent(locale);
  const isAiCreator = current === aiCreator.id;
  const others = programs.filter(
    (p) => isAiCreator || p.id !== (current as Program).id,
  );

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
              <Link href={coursePathFor(p.id, locale)} className={linkClass}>
                <span>{courseHeading(p)}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          {!isAiCreator && (
            <li>
              <Link href={coursePathFor("ai-creator", locale)} className={linkClass}>
                <span>{ac.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          )}
        </ul>
      </Container>
    </Panel>
  );
}
