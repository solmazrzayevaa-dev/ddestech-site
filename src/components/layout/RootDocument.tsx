import type { CSSProperties, ReactNode } from "react";
import { Analytics } from "@/components/layout/Analytics";
import { FirstTouch } from "@/components/layout/FirstTouch";
import { organizationSchema, toJsonLd } from "@/lib/structuredData";

/**
 * `<html>` + `<body>` — AZ və RU root layout-ları üçün ortaq.
 * Dil, şrift class-ı və (RU üçün) şrift fallback-ı yalnız burada fərqlənir.
 */
export function RootDocument({
  lang,
  className,
  style,
  children,
}: {
  lang: string;
  className: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <html lang={lang} className={className} style={style}>
      {/* suppressHydrationWarning: brauzer genişlənmələri (parol menecerləri və s.)
          <body>-yə öz atributlarını əlavə edir və React bunu uyğunsuzluq sayır.
          Yalnız bu elementin atributlarına aiddir — məzmun yoxlanışı qalır. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          // Məzmun statikdir və site.ts-dən gəlir — istifadəçi girişi yoxdur.
          dangerouslySetInnerHTML={{
            __html: toJsonLd(organizationSchema),
          }}
        />
        <Analytics />
        <FirstTouch />
      </body>
    </html>
  );
}
