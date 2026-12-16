import { aiCreator, pageChrome } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * AI Creator banner-i və modalının ortaq hissələri.
 * Mənbə: `ai-creator-banner.html` → `.acb__spark`, `.ac-status`, `.ac-chip`,
 * `.ac-motto`, `.ac-price`.
 *
 * Breakpoint-lər referansdakı kimi 960px və 860px-dir (Tailwind-in 768/1024
 * default-ları deyil) — dizayn dəyişməsin deyə `min-[960px]:` şəklində yazılır.
 */

/** "● Qeydiyyat açıqdır" */
export function StatusPill({ children }: { children: string }) {
  return (
    <span className="rounded-pill inline-flex items-center gap-2 bg-white/15 px-3.5 py-2 text-sm font-semibold">
      <span
        aria-hidden="true"
        className="bg-lime size-2 shrink-0 rounded-full"
      />
      {children}
    </span>
  );
}

/** Əyilmiş lime "Yeni proqram" nişanı. */
export function NewChip({ label = aiCreator.chip }: { label?: string } = {}) {
  return (
    <span className="rounded-pill bg-lime text-ink inline-block -rotate-3 px-3.5 py-2 text-sm font-bold">
      {label}
    </span>
  );
}

/** "Tək nəfərlik böyük komanda." — sakit hissə ağ/72, vurğu lime. */
export function Motto({
  className,
  soft = aiCreator.mottoSoft,
  text = aiCreator.motto,
}: {
  className?: string;
  soft?: string;
  text?: string;
}) {
  return (
    <p
      className={cn(
        "mt-3.5 mb-0 font-medium tracking-[-0.03em] leading-[1.15]",
        className,
      )}
    >
      <span className="text-white/70">{soft}</span>{" "}
      <span className="text-lime">{text}</span>
    </p>
  );
}

type PriceProps = {
  price: number;
  /** Qiymət rəqəminin ölçüsü — banner 48px, footer 30px, xülasə 36px. */
  size: "lg" | "md" | "sm";
  /** Tünd fon (banner) və ya ağ fon (modal) üçün rəng dəsti. */
  tone: "on-dark" | "on-light";
  /** Qiymətin yanındakı vahid (default: Azərbaycan dili — "/ay"). */
  perMonth?: string;
};

const priceSizes = {
  lg: "text-[48px]",
  md: "text-[36px]",
  sm: "text-[30px]",
} as const;

const suffixSizes = {
  lg: "text-base",
  md: "text-[15px]",
  sm: "text-[15px]",
} as const;

/** "120 ₼ /ay" */
export function PriceRow({
  price,
  size,
  tone,
  perMonth = pageChrome.perMonth,
}: PriceProps) {
  const dark = tone === "on-dark";

  return (
    <div className="mt-1.5 flex items-baseline gap-2">
      <strong
        className={cn(
          "font-display leading-none font-bold",
          priceSizes[size],
        )}
      >
        {price} ₼
      </strong>
      <small
        className={cn(
          "font-semibold",
          suffixSizes[size],
          dark ? "text-white/80" : "text-web-text-muted",
        )}
      >
        {perMonth}
      </small>
    </div>
  );
}
