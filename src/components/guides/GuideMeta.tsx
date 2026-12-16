import { guidesPage } from "@/content/site";
import type { Guide } from "@/content/guides";
import { formatAzDate } from "@/lib/guides";

/** "DesTech · 16 dekabr 2026 · 5 dəq oxu" — semantik <time> ilə. */
export function GuideMeta({ guide }: { guide: Guide }) {
  return (
    <p className="text-web-text-muted m-0 flex flex-wrap items-center gap-x-2 text-sm font-semibold">
      <span>{guidesPage.byline}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={guide.datePublished}>{formatAzDate(guide.datePublished)}</time>
      <span aria-hidden="true">·</span>
      <span>{guidesPage.readingTime(guide.readingMinutes)}</span>
    </p>
  );
}
