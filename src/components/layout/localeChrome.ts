import { getContent, langSwitch, type Locale } from "@/content/locale";
import type { HeaderCopy, HeaderLangSwitch } from "@/components/layout/Header";
import { coursePathFor, type CourseId } from "@/lib/localeRoutes";

/**
 * Kurs səhifələri üçün `<Header>` prop-ları (server tərəfdə hazırlanır).
 * AZ: default mətnlər + "RU" keçidi. RU: rus mətnləri + "AZ" keçidi, loqo → "/".
 * Dil keçidi həmişə eyni kursun əkiz səhifəsinə aparır.
 */
export function headerPropsFor(locale: Locale, course: CourseId, ctaHref: string) {
  const other: Locale = locale === "ru" ? "az" : "ru";
  const sw = langSwitch[locale];

  const switchProps: HeaderLangSwitch = {
    href: coursePathFor(course, other),
    label: sw.label,
    ariaLabel: sw.ariaLabel,
    lang: sw.targetLang,
  };

  if (locale === "az") {
    return { ctaHref, langSwitch: switchProps };
  }

  const c = getContent(locale);
  const copy: HeaderCopy = {
    ariaLabel: c.nav.ariaLabel,
    ctaLabel: c.nav.cta.label,
    menuOpenLabel: c.nav.menuOpenLabel,
    menuCloseLabel: c.nav.menuCloseLabel,
    links: c.navLinks,
    homeHref: "/",
  };
  return {
    ctaHref,
    copy,
    langSwitch: switchProps,
    navBreakpoint: 1100 as const,
  };
}
