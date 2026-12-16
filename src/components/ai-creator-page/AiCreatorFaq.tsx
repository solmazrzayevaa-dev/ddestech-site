import { Container, Panel } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import { fillAiCreatorTemplate } from "@/lib/aiCreatorText";

/** Kursa aid suallar — sətirlər schema-ya da eyni siyahıdan gedir (`getAiCreatorFaqItems`). */
export function getAiCreatorFaqItems(locale: Locale = "az") {
  const { aiCreatorPage, contact } = getContent(locale);
  return aiCreatorPage.faq.map((item) => ({
    question: item.question,
    answer: fillAiCreatorTemplate(item.answer, contact.address),
  }));
}

export function AiCreatorFaq({ locale = "az" }: { locale?: Locale } = {}) {
  const { aiCreatorPage } = getContent(locale);
  const aiCreatorFaqItems = getAiCreatorFaqItems(locale);

  return (
    <Panel tone="bg" aria-labelledby="aiCreatorFaqTitle">
      <Container className="py-[clamp(48px,7vw,96px)]">
        <h2
          id="aiCreatorFaqTitle"
          className="text-web-h2-m lg:text-web-h2 m-0 mb-8"
        >
          {aiCreatorPage.faqHeading}
        </h2>
        <div className="border-t border-[#d6d1c7]">
          {aiCreatorFaqItems.map((item) => (
            <details key={item.question} className="group border-b border-[#d6d1c7]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-[18px] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                <h3 className="m-0 text-[18px] leading-[1.3] font-semibold">
                  {item.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-pink-deep text-2xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="text-web-text-muted m-0 max-w-[760px] pb-6 text-base leading-[1.6]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Panel>
  );
}
