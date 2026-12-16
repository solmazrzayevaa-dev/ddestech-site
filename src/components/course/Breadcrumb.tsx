import Link from "next/link";
import { Container } from "@/components/ui";
import { pageChrome, programPage } from "@/content/site";
import { homePath } from "@/lib/routes";

/** Görünən breadcrumb — BreadcrumbList schema ilə eyni iki pillə. */
export function Breadcrumb({ title }: { title: string }) {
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
          <li aria-current="page">
            {title} {programPage.titleSuffix}
          </li>
        </ol>
      </Container>
    </nav>
  );
}
