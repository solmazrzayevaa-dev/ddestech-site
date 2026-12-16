import { Button, GlassCard, Pill } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import type { Program } from "@/content/site";
import { cn } from "@/lib/cn";
import { bgClass, orbGradient, textClass } from "@/components/sections/programColors";

/** Kurs səhifəsinin hero paneli — proqramın tema rəngində (əvvəlki drawer başlığı). */
export function CourseHero({
  program,
  locale = "az",
}: {
  program: Program;
  locale?: Locale;
}) {
  const { programDetailLabels: L, programPage, courseHeading } =
    getContent(locale);
  const { theme } = program;
  const facts = [
    [L.durationLabel, program.duration],
    [L.formatLabel, program.format],
    [L.paymentLabel, program.payment],
    [programPage.modulesLabel, program.moduleCount],
  ];

  return (
    <section
      className={cn(
        "rounded-xl-m relative overflow-hidden p-[clamp(24px,4vw,56px)]",
        bgClass[theme.bg],
        textClass[theme.fg],
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "rounded-pill absolute -top-[70px] -right-[60px] size-[220px] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.35)]",
          orbGradient[theme.orb],
        )}
      />
      <div className="relative mx-auto flex max-w-web flex-col gap-5">
        <div className="flex flex-wrap gap-1.5">
          {program.chips.map((chip) => (
            <Pill key={chip}>{chip}</Pill>
          ))}
        </div>

        <h1 className="m-0 text-[clamp(40px,6vw,80px)] leading-[0.95] font-semibold tracking-[-0.05em]">
          {courseHeading(program)}
        </h1>

        <p className="m-0 max-w-[560px] text-[17px] leading-[1.5] font-medium">
          {program.summary}
        </p>

        <GlassCard
          radius="mosaic"
          className="grid max-w-[760px] grid-cols-2 gap-3 p-3.5 sm:grid-cols-4"
        >
          {facts.map(([label, value]) => (
            <div key={label}>
              <div className="text-web-text-muted text-xs font-semibold">
                {label}
              </div>
              <div className="text-base font-bold">{value}</div>
            </div>
          ))}
        </GlassCard>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            href="#muraciet"
            variant={theme.fg === "paper" ? "surface" : "dark"}
            arrow
          >
            {programPage.heroCta}
          </Button>
          {program.next && (
            <span className="text-sm font-semibold">
              {L.nextGroup}: <span className="font-display">{program.next}</span>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
