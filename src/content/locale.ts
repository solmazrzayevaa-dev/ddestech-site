import * as az from "@/content/site";
import * as ru from "@/content/site.ru";
import type { Copy, Locale } from "@/content/localeTypes";
import type { FaqItem, Program } from "@/content/site";

/**
 * Dilə görə məzmun — YALNIZ server komponentləri və səhifə faylları üçün.
 * Klient komponentləri (Header, Apply, Faq, Teachers, AiCreatorRegistration) hər iki dilin
 * mətnini bundle-a salmasın deyə mətni `copy` prop-u ilə server-dən alır; defaultu
 * Azərbaycan dilidir və `site.ts`-dən birbaşa oxunur.
 *
 * `getContent("az")` `site.ts`-dəki dəyərləri olduğu kimi qaytarır: AZ səhifələri dəyişmir.
 */

export type { Locale } from "@/content/localeTypes";

export type AiCreatorCopy = ru.AiCreatorCopy;

export interface LocaleContent {
  locale: Locale;
  /** `<html lang>`. */
  lang: Locale;
  /** OpenGraph locale. */
  ogLocale: "az_AZ" | "ru_RU";
  site: Copy<typeof az.site>;
  heroImageAlt: string;
  contact: Copy<typeof az.contact>;
  pageChrome: Copy<typeof az.pageChrome>;
  nav: Copy<typeof az.nav>;
  navLinks: readonly az.NavLink[];
  programs: readonly Program[];
  programDetailLabels: Copy<typeof az.programDetailLabels>;
  studyFormat: Copy<typeof az.studyFormat>;
  programPage: {
    heroCta: string;
    modulesLabel: string;
    answerBlock(program: Program): string;
    metaTitle(program: Program): string;
    metaDescription(program: Program): string;
  };
  /** "Курс графического дизайна" / "Qrafik dizayn kursu". */
  courseHeading(program: Pick<Program, "id" | "title">): string;
  courseFaq(program: Program): FaqItem[];
  otherProgramsSection: { label: string; heading: string };
  courseFaqSection: Copy<typeof az.courseFaqSection>;
  aiCreator: Copy<AiCreatorCopy>;
  aiCreatorDetails: Copy<typeof az.aiCreatorDetails>;
  aiCreatorPage: Copy<ru.AiCreatorPageCopy> & {
    aiPlan?: Copy<typeof az.aiCreatorPage>["aiPlan"];
  };
  apply: Copy<typeof az.apply>;
  applyUi: Copy<typeof az.applyUi>;
  leadSource: Copy<typeof az.leadSource>;
  leadMessages: Copy<typeof az.leadMessages>;
  faqSection: Copy<typeof az.faqSection>;
  teachers: readonly az.Teacher[];
  teachersSection: Copy<typeof az.teachersSection>;
  footer: Copy<typeof az.footer>;
  /** Müəllim kartında "Ətraflı" linki var? (müəllim səhifələri yalnız AZ-dır) */
  teacherLinks: boolean;
}

const azContent: LocaleContent = {
  locale: "az",
  lang: "az",
  ogLocale: "az_AZ",
  site: az.site,
  heroImageAlt: az.hero.imageAlt,
  contact: az.contact,
  pageChrome: az.pageChrome,
  nav: az.nav,
  navLinks: az.navLinks,
  programs: az.programs,
  programDetailLabels: az.programDetailLabels,
  studyFormat: az.studyFormat,
  programPage: {
    heroCta: az.programPage.heroCta,
    modulesLabel: az.programPage.modulesLabel,
    answerBlock: az.programPage.answerBlock,
    metaTitle: az.programPage.metaTitle,
    metaDescription: az.programPage.metaDescription,
  },
  courseHeading: (program) => `${program.title} ${az.programPage.titleSuffix}`,
  courseFaq: az.courseFaq,
  otherProgramsSection: {
    label: az.otherProgramsSection.label,
    heading: az.otherProgramsSection.heading,
  },
  courseFaqSection: az.courseFaqSection,
  aiCreator: az.aiCreator,
  aiCreatorDetails: az.aiCreatorDetails,
  aiCreatorPage: az.aiCreatorPage,
  apply: az.apply,
  applyUi: az.applyUi,
  leadSource: az.leadSource,
  leadMessages: az.leadMessages,
  faqSection: az.faqSection,
  teachers: az.teachers,
  teachersSection: az.teachersSection,
  footer: az.footer,
  teacherLinks: true,
};

const ruContent: LocaleContent = {
  locale: "ru",
  lang: "ru",
  ogLocale: "ru_RU",
  site: ru.site,
  heroImageAlt: ru.heroImageAlt,
  contact: ru.contact,
  pageChrome: ru.pageChrome,
  nav: ru.nav,
  navLinks: ru.navLinks,
  programs: ru.programs,
  programDetailLabels: ru.programDetailLabels,
  studyFormat: ru.studyFormat,
  programPage: ru.programPage,
  courseHeading: (program) => ru.courseName(program),
  courseFaq: ru.courseFaq,
  otherProgramsSection: ru.otherProgramsSection,
  courseFaqSection: ru.courseFaqSection,
  aiCreator: ru.aiCreator,
  aiCreatorDetails: ru.aiCreatorDetails,
  aiCreatorPage: ru.aiCreatorPage,
  apply: ru.apply,
  applyUi: ru.applyUi,
  leadSource: ru.leadSource,
  leadMessages: ru.leadMessages,
  faqSection: ru.faqSection,
  teachers: ru.teachers,
  teachersSection: ru.teachersSection,
  footer: ru.footer,
  teacherLinks: false,
};

export function getContent(locale: Locale = "az"): LocaleContent {
  return locale === "ru" ? ruContent : azContent;
}

/** Naməlum/boş dəyəri `"az"`-a endirir (formun gizli `locale` sahəsi üçün). */
export function parseLocale(raw: unknown): Locale {
  return raw === "ru" ? "ru" : "az";
}

/** Dil keçidi: AZ səhifəsində "RU", RU səhifəsində "AZ". */
export const langSwitch: Record<
  Locale,
  { label: string; ariaLabel: string; targetLang: Locale }
> = {
  az: { label: "RU", ariaLabel: "Səhifənin rus dilindəki versiyası", targetLang: "ru" },
  ru: { label: "AZ", ariaLabel: "Версия страницы на азербайджанском языке", targetLang: "az" },
};
