import Link from "next/link";
import { Container } from "@/components/ui";
import { getContent, type Locale } from "@/content/locale";
import { homePath } from "@/lib/routes";

/**
 * Görünən breadcrumb — BreadcrumbList schema ilə eyni iki pillə.
 * `heading`: səhifənin tam adı ("Qrafik dizayn kursu" / "Курс графического дизайна").
 */
export function Breadcrumb({
  heading,
  locale = "az",
}: {
  heading: string;
  locale?: Locale;
}) {
  const { pageChrome } = getContent(locale);

  return (
    <nav aria-label={pageChrome.breadcrumbAriaLabel}>
      <Container>
        <ol className="text-web-text-muted m-0 flex list-none flex-wrap items-center gap-2 p-0 text-sm font-semibold">
          <li>
            <Link href={homePath} className="text-ink underline-offset-4 hover:underline">
              {pageChrome.breadcrumbHome}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{heading}</li>
        </ol>
      </Container>
    </nav>
  );
}
