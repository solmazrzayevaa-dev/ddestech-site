import { NextResponse, type NextRequest } from "next/server";
import { guideSlugs } from "@/content/guideSlugs";

/**
 * Bələdçi üçün real HTTP 404.
 *
 * Layihədə `cacheComponents` açıqdır: dinamik `[slug]` route-unda `dynamicParams = false`
 * build-i sındırır, `notFound()` isə prerender olunmayan slug üçün 200 (soft 404) qaytarırdı.
 * Burada `/beledci/<slug>` istəyi `guideSlugs.ts`-dəki siyahıya baxılır; tanınmayan (və ya
 * artıq-seqmentli) yol mövcud olmayan bir yola yenidən yazılır (rewrite) → Next standart
 * 404 səhifəsini 404 statusu ilə göstərir. Tanınan slug-lar toxunulmadan statik səhifəyə gedir.
 */
const known = new Set<string>(guideSlugs);

export function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  // segments[0] === "beledci" (matcher təmin edir); segments[1] slug.
  if (segments.length === 2 && known.has(segments[1])) {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL("/_guide-not-found", request.url));
}

export const config = {
  matcher: ["/beledci/:path+"],
};
