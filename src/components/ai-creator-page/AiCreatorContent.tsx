import Link from "next/link";
import { Button, Container, Panel, SectionLabel } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";
import { fillAiCreatorTemplate } from "@/lib/aiCreatorText";

/**
 * Qısa cavab + kursun tam məzmunu (əvvəlki modal/drawer "Proqram" tabı):
 * giriş, kimlər üçündür, 8 modul, qiymət və Claude abunəliyi qeydi.
 */
export function AiCreatorContent({ locale = "az" }: { locale?: Locale } = {}) {
  const {
    aiCreator,
    aiCreatorDetails,
    aiCreatorPage,
    contact,
    pageChrome,
  } = getContent(locale);
  const { aiPlan } = aiCreatorPage;

  return (
    <Panel tone="bg" aria-labelledby="aiCreatorContentTitle">
      <Container className="flex flex-col gap-[clamp(40px,6vw,72px)] py-[clamp(48px,7vw,96px)]">
        <div className="flex max-w-[860px] flex-col gap-4">
          <SectionLabel>{aiCreatorPage.answerLabel}</SectionLabel>
          <p className="text-web-statement m-0 text-[clamp(20px,2.4vw,28px)]">
            {fillAiCreatorTemplate(aiCreatorPage.answerText, contact.address)}
          </p>
        </div>

        <div className="flex max-w-[860px] flex-col gap-4">
          <h2
            id="aiCreatorContentTitle"
            className="m-0 text-[clamp(26px,3.4vw,40px)] leading-[1.15] font-semibold tracking-[-0.03em]"
          >
            {aiCreatorDetails.introLead}
          </h2>
          <p className="text-web-text-muted m-0 text-[18px] leading-[1.55] font-medium">
            {aiCreatorDetails.introText}
          </p>
        </div>

        <section aria-labelledby="aiCreatorAudienceTitle" className="max-w-[860px]">
          <h2
            id="aiCreatorAudienceTitle"
            className="mt-0 mb-3 text-[26px] leading-[1.15] font-semibold tracking-[-0.03em]"
          >
            {aiCreatorDetails.audienceLabel}
          </h2>
          <p className="text-web-text-muted m-0 text-base leading-[1.6]">
            {aiCreatorDetails.audienceText}
          </p>
        </section>

        <section aria-labelledby="aiCreatorProgramTitle">
          <h2
            id="aiCreatorProgramTitle"
            className="mt-0 mb-4 text-[26px] leading-[1.15] font-semibold tracking-[-0.03em]"
          >
            {aiCreatorDetails.programLabel}
            <span className="sr-only"> — {aiCreatorPage.modulesHeading}</span>
          </h2>
          <ol className="border-web-border m-0 grid list-none grid-cols-1 gap-x-12 border-b p-0 md:grid-cols-2">
            {aiCreatorDetails.modules.map((module) => (
              <li
                key={module.number}
                className="border-web-border grid grid-cols-[48px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 border-t py-5"
              >
                <span className="font-display text-pink-deep text-base font-bold">
                  {module.number}
                </span>
                <div>
                  <span className="text-pink-deep text-[13px] font-bold">
                    {module.role}
                  </span>
                  <h3 className="m-0 text-[17px] leading-[1.3] font-semibold">
                    {module.title}
                  </h3>
                  <p className="text-web-text-muted mt-1 mb-0 text-sm leading-[1.5]">
                    {module.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="bg-web-surface shadow-card flex flex-wrap items-center justify-between gap-6 rounded-[28px] p-6 md:p-8">
          <div>
            <p className="text-web-text-muted m-0 text-[13px] font-semibold">
              {aiCreatorPage.priceLabel}
            </p>
            <p className="m-0 mt-1.5 flex items-baseline gap-2">
              <strong className="font-display text-[36px] leading-none font-bold">
                {AI_CREATOR_PRICE_AZN} ₼
              </strong>
              <small className="text-web-text-muted text-[15px] font-semibold">
                {pageChrome.perMonth}
              </small>
            </p>
            <p className="text-web-text-muted m-0 mt-2 text-sm">
              {aiCreator.summary.paymentValue}. {aiCreatorDetails.footerNote}.
            </p>
            <p className="text-web-text-muted m-0 mt-1 text-sm">
              {contact.address}
            </p>
          </div>
          <Button href={`#${aiCreator.registerId}`} size="lg" arrow>
            {aiCreatorDetails.footerCta}
          </Button>
        </div>

        {/* /ai-plan yalnız Azərbaycan dilindədir — rus səhifəsində bu blok yoxdur. */}
        {aiPlan && (
          <aside
            aria-labelledby="aiCreatorPlanTitle"
            className="bg-web-bg-alt flex flex-wrap items-center justify-between gap-6 rounded-[28px] p-6 md:p-8"
          >
            <div className="max-w-[640px]">
              <h2
                id="aiCreatorPlanTitle"
                className="m-0 text-[24px] leading-[1.15] font-semibold tracking-[-0.03em]"
              >
                {aiPlan.heading}
              </h2>
              <p className="text-web-text-muted mt-2 mb-0 text-base leading-[1.55]">
                {aiPlan.text}
              </p>
            </div>
            <Link
              href={aiPlan.href}
              className="rounded-pill bg-ink text-paper hover:bg-ink/90 inline-flex h-[52px] items-center px-[22px] text-[15px] font-bold no-underline transition-colors"
            >
              {aiPlan.cta}
            </Link>
          </aside>
        )}
      </Container>
    </Panel>
  );
}
