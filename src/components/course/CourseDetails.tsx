import { Icons, Pill } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import type { Program } from "@/content/site";
import { cn } from "@/lib/cn";
import { textClass } from "@/components/sections/programColors";

/** Bölmə başlığı: səhifə quruluşu üçün real <h2>, görünüşü redaksiya etiketi. */
function Heading({ children }: { children: string }) {
  return <h2 className="text-web-label text-web-text-muted m-0">{children}</h2>;
}

/** Hero-dan sonrakı qısa fakt bloku (AI köməkçilərin sitat gətirməsi üçün). */
export function AnswerBlock({
  program,
  locale = "az",
}: {
  program: Program;
  locale?: Locale;
}) {
  const { programPage } = getContent(locale);

  return (
    <p className="text-web-body mx-auto m-0 max-w-[820px] px-[clamp(16px,3vw,40px)] text-[clamp(17px,1.5vw,20px)] leading-[1.6] font-medium">
      {programPage.answerBlock(program)}
    </p>
  );
}

/** Drawer-dəki (a)–(f) məzmun bölmələri, kurs səhifəsi üçün. */
export function CourseDetails({
  program,
  locale = "az",
}: {
  program: Program;
  locale?: Locale;
}) {
  const { programDetailLabels: L, studyFormat } = getContent(locale);
  const { theme } = program;

  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-col gap-12 px-[clamp(16px,3vw,40px)] py-[clamp(24px,4vw,56px)]">
      <section className="flex flex-col gap-3.5">
        <Heading>{L.audience}</Heading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2">
          {program.audience.map((item) => (
            <div key={item.title} className="bg-paper shadow-card rounded-mosaic p-4">
              <h3 className="m-0 text-[15px] font-bold">{item.title}</h3>
              <p className="text-web-text-muted m-0 mt-1.5 text-sm leading-[1.5] font-medium">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3.5">
        <Heading>{L.outcomes}</Heading>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {program.outcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="bg-ink text-lime rounded-pill mt-px inline-flex size-6 shrink-0 items-center justify-center"
              >
                <Icons.Check size={12} />
              </span>
              <span className="text-web-body">{outcome}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-1.5">
        <div className="mb-2 flex items-baseline justify-between">
          <Heading>{L.curriculum}</Heading>
          <span className="text-web-text-muted text-[13px] font-semibold">
            {program.moduleCount}
          </span>
        </div>
        <ol className="m-0 flex list-none flex-col p-0">
          {program.modules.map((module) => (
            <li
              key={module.number}
              className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 border-t border-[#d6d1c7] py-[18px]"
            >
              <span className={cn("font-display text-lg font-semibold", textClass[theme.accent])}>
                {module.number}
              </span>
              <div>
                <h3 className="m-0 text-lg leading-[1.25] font-semibold tracking-[-0.02em]">
                  {module.title}
                </h3>
                <p className="text-web-text-muted m-0 mt-1.5 text-sm leading-[1.55] font-medium">
                  {module.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3.5">
        <Heading>{L.tools}</Heading>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {program.tools.map((tool) => (
            <li key={tool}>
              <Pill className="h-[34px] shadow-[0_1px_0_rgba(21,18,40,0.04),0_6px_16px_-12px_rgba(21,18,40,0.3)]">
                {tool}
              </Pill>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3.5">
        <Heading>{L.howYouStudy}</Heading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2">
          {studyFormat.map((card) => (
            <div
              key={card.value}
              className={cn("rounded-mosaic p-4", card.highlight ? "bg-lime" : "bg-paper")}
            >
              <div className="font-display text-[22px] font-semibold">{card.value}</div>
              <div
                className={cn(
                  "mt-1.5 text-[13px] leading-[1.45] font-medium",
                  card.highlight ? "text-ink" : "text-web-text-muted",
                )}
              >
                {card.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-paper on-dark flex flex-col gap-2.5 rounded-[22px] p-[22px]">
        <h2 className="text-web-label text-lime m-0">{L.final}</h2>
        <p className="text-web-body m-0">{program.final}</p>
      </section>
    </div>
  );
}
