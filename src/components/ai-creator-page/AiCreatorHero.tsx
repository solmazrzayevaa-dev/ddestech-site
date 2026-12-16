import Link from "next/link";
import { NewChip, Motto, PriceRow } from "@/components/sections/AiCreatorParts";
import { Button, Container, Panel } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";
import { homePath } from "@/lib/routes";

/**
 * /ai-creator hero — ana səhifədəki AI Creator banneri ilə eyni vizual dil
 * (tünd → çəhrayı qradiyent), içində görünən breadcrumb.
 * `-mt-18`: üzən nav pill-in hündürlüyünü kompensasiya edir (Hero ilə eyni).
 */
export function AiCreatorHero({ locale = "az" }: { locale?: Locale } = {}) {
  const { aiCreator, aiCreatorDetails, aiCreatorPage, pageChrome } =
    getContent(locale);
  const facts = [aiCreator.summary.durationValue, ...aiCreator.meta];

  return (
    <Panel
      tone="ink"
      aria-labelledby="aiCreatorPageTitle"
      className="-mt-18 bg-[linear-gradient(180deg,#1d1b20_0%,#3a1a38_30%,#7d1f55_62%,#b8226f_100%)]"
    >
      <Container className="relative pt-[104px] pb-[clamp(40px,6vw,80px)]">
        <nav aria-label={pageChrome.breadcrumbAriaLabel}>
          <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-sm font-semibold text-white/80">
            <li>
              <Link
                href={homePath}
                className="text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                {pageChrome.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {aiCreator.title}
            </li>
          </ol>
        </nav>

        <div className="mt-8 flex max-w-[860px] flex-col items-start gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <NewChip label={aiCreator.chip} />
          </div>

          <h1
            id="aiCreatorPageTitle"
            className="m-0 text-[clamp(36px,6vw,80px)] leading-[1.02] font-semibold tracking-[-0.045em] text-white"
          >
            {aiCreatorPage.h1}
          </h1>

          <Motto
            className="!mt-0 text-[clamp(20px,2.4vw,30px)]"
            soft={aiCreator.mottoSoft}
            text={aiCreator.motto}
          />

          <p className="m-0 max-w-[640px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] font-medium text-white">
            <span className="text-white/70">{aiCreator.intro.leadSoft}</span>{" "}
            <strong className="font-bold">{aiCreator.intro.lead}</strong>{" "}
            {aiCreator.intro.text}
          </p>

          <ul
            aria-label={aiCreatorPage.metaLabel}
            className="m-0 flex list-none flex-wrap gap-2.5 p-0"
          >
            {facts.map((fact) => (
              <li
                key={fact}
                className="rounded-pill bg-white/15 px-4 py-2 text-sm font-semibold text-white"
              >
                {fact}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <PriceRow
              price={AI_CREATOR_PRICE_AZN}
              size="lg"
              tone="on-dark"
              perMonth={pageChrome.perMonth}
            />
            <Button
              href={`#${aiCreator.registerId}`}
              size="lg"
              arrow
            >
              {aiCreatorPage.heroCta}
            </Button>
          </div>
          <p className="m-0 text-sm font-semibold text-white/80">
            {aiCreatorDetails.footerNote}
          </p>
        </div>
      </Container>
    </Panel>
  );
}
