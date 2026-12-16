import Link from "next/link";
import { Container } from "@/components/ui";
import { guidesPage, pageChrome } from "@/content/site";
import { guidesPath, homePath } from "@/lib/routes";

/**
 * Bələdçi breadcrumb-ı: Ana səhifə / Bələdçi (index) və ya Ana səhifə / Bələdçi / <yazı>.
 * BreadcrumbList schema ilə eyni pillələr. `title` verilməsə index səhifəsidir.
 */
export function GuidesBreadcrumb({ title }: { title?: string }) {
  const linkClass = "text-ink underline-offset-4 hover:underline";
  return (
    <nav aria-label={pageChrome.breadcrumbAriaLabel}>
      <Container>
        <ol className="text-web-text-muted m-0 flex list-none flex-wrap items-center gap-2 p-0 text-sm font-semibold">
          <li>
            <Link href={homePath} className={linkClass}>
              {pageChrome.breadcrumbHome}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {title ? (
            <>
              <li>
                <Link href={guidesPath} className={linkClass}>
                  {guidesPage.breadcrumbLabel}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{title}</li>
            </>
          ) : (
            <li aria-current="page">{guidesPage.breadcrumbLabel}</li>
          )}
        </ol>
      </Container>
    </nav>
  );
}
