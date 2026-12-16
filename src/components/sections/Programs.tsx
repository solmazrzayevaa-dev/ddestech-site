import Link from "next/link";
import { Container, Icons, Panel, Pill, SectionLabel } from "@/components/ui";
import { programs, programsSection } from "@/content/site";
import { cn } from "@/lib/cn";
import { programPath } from "@/lib/routes";
import { ProgramVisual, tileBackground } from "./ProgramVisual";
import { bgClass, textClass } from "./programColors";

/**
 * Proqramlar bölməsi — 3 kart, hər birində 3D + şüşə vizual.
 * "Ətraflı" linki kursun öz səhifəsinə aparır (Faza 2).
 * Referans: design/landing-reference.html → `<section id="proqramlar">`.
 */
/** Button (glass, sm, arrow) ilə eyni görünüş — next/link üçün. */
const buttonClasses =
  "group glass text-ink rounded-pill inline-flex h-11 items-center gap-3 pr-1.5 pl-4 text-web-small font-semibold whitespace-nowrap no-underline transition-colors";

export function Programs() {
  return (
    <>
      <Panel
        id={programsSection.id}
        tone="alt"
        className="scroll-mt-[90px] py-[clamp(48px,6vw,88px)]"
      >
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-[760px] flex-col gap-[18px]">
            <SectionLabel number="01">Tədris proqramları</SectionLabel>
            <h2 className="text-web-h2-m lg:text-web-h2 m-0">
              <span className="text-web-text-soft">
                {programsSection.headingSoft}
              </span>
              <br />
              {programsSection.heading}
            </h2>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
            {programs.map((program) => (
              <article
                key={program.id}
                className={cn(
                  "rounded-md flex flex-col gap-3.5 p-3",
                  bgClass[program.theme.bg],
                )}
              >
                <div className="flex flex-col gap-3.5 px-3 pt-3 pb-1">
                  <div className="flex flex-wrap gap-1.5">
                    {program.cardChips.map((chip) => (
                      <Pill key={chip}>{chip}</Pill>
                    ))}
                  </div>

                  <h3
                    className={cn(
                      "m-0 text-[clamp(28px,2.6vw,36px)] leading-[0.98] font-semibold tracking-[-0.045em]",
                      textClass[program.theme.cardTitleFg],
                    )}
                  >
                    {program.titleLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>

                  <p
                    className={cn(
                      "m-0 text-[15px] leading-[1.5] font-medium",
                      textClass[program.theme.cardBodyFg],
                    )}
                  >
                    {program.cardDescription}
                  </p>
                </div>

                {/* Vizual plitə — dekorasiya, üstündə şüşə "Ətraflı" düyməsi */}
                <div
                  className={cn(
                    "rounded-[20px] relative h-[300px] overflow-hidden",
                    tileBackground[program.id],
                  )}
                >
                  <ProgramVisual id={program.id} />

                  <Link
                    href={programPath(program)}
                    className={cn(
                      buttonClasses,
                      "absolute bottom-2.5 left-2.5 z-3",
                    )}
                  >
                    <span className="sr-only">{program.title} — </span>
                    {programsSection.detailsLabel}
                    <span
                      aria-hidden="true"
                      className="bg-ink text-paper rounded-pill inline-flex size-8 items-center justify-center transition-transform duration-300 group-hover:-rotate-45"
                    >
                      <Icons.ArrowRight size={14} />
                    </span>
                  </Link>

                  <Pill
                    variant={program.id === "uxui" ? "surface" : "ink"}
                    className="absolute top-2.5 right-2.5 z-3"
                  >
                    {program.price}
                  </Pill>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Panel>
    </>
  );
}
