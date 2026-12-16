"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button, CircleButton, Icons } from "@/components/ui";
import { nav, navLinks, site, type NavLink } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Üzən şüşə nav pill — sticky, hero fotosunun üzərində.
 * Referans: design/landing-reference.html → `<header>` + `.navlinks`.
 *
 * ≤900px: link qrupu gizlənir, hamburger görünür → tam ekran menyu.
 * Menyu Esc ilə bağlanır, fokus panel içində qalır, açıq olanda səhifə
 * scroll olunmur (CLAUDE.md → Əlçatanlıq).
 */

/**
 * Dil mətnləri. Verilməsə Azərbaycan dili (`site.ts`). Rus səhifələri serverdən
 * `getContent("ru")`-dan götürülmüş dəyəri ötürür — beləcə klient bundle-ına
 * iki dilin mətni birlikdə düşmür.
 */
export interface HeaderCopy {
  ariaLabel: string;
  ctaLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  links: readonly NavLink[];
  /** Loqonun ünvanı (AZ: "/#top", RU: "/"). */
  homeHref: string;
}

/** Digər dildəki əkiz səhifəyə keçid ("RU" / "AZ"). */
export interface HeaderLangSwitch {
  href: string;
  label: string;
  ariaLabel: string;
  /** Hədəf səhifənin dili (`lang` / `hreflang`). */
  lang: string;
}

const azCopy: HeaderCopy = {
  ariaLabel: nav.ariaLabel,
  ctaLabel: nav.cta.label,
  menuOpenLabel: nav.menuOpenLabel,
  menuCloseLabel: nav.menuCloseLabel,
  links: navLinks,
  homeHref: "/#top",
};

/**
 * Link qrupunun görünmə həddi. Default 900px; rus etiketləri uzundur, ona görə
 * RU səhifələri 1100px istifadə edir (Tailwind sinifləri statik olmalıdır).
 */
const breakpoints = {
  900: {
    links: "min-[900px]:flex",
    hamburger: "min-[900px]:hidden",
    panel: "min-[900px]:hidden",
  },
  1100: {
    links: "min-[1100px]:flex",
    hamburger: "min-[1100px]:hidden",
    panel: "min-[1100px]:hidden",
  },
} as const;

interface HeaderProps {
  /**
   * "Müraciət et" düyməsinin ünvanı. Ana səhifədə `#muraciet`; kurs səhifəsində
   * həmin səhifənin öz formuna (`#muraciet`) və ya AI Creator-da `#qeydiyyat`-a.
   */
  ctaHref?: string;
  /** Mətnlər (default: Azərbaycan dili). */
  copy?: HeaderCopy;
  /** Verilsə nav-da kiçik dil keçidi göstərilir. */
  langSwitch?: HeaderLangSwitch;
  navBreakpoint?: keyof typeof breakpoints;
}

export function Header({
  ctaHref = nav.cta.href,
  copy = azCopy,
  langSwitch,
  navBreakpoint = 900,
}: HeaderProps = {}) {
  const bp = breakpoints[navBreakpoint];
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Esc ilə bağlanma + fokus tələsi
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Açıq olanda səhifə scroll olunmur
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Menyu açılanda fokus panelə, bağlananda hamburger düyməsinə qayıdır.
  // İlk render-də işləmir — əks halda səhifə yüklənəndə fokusu oğurlayardı.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }

    if (open) {
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    } else {
      toggleRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <>
      <header className="sticky top-web-frame z-30 flex h-15 justify-center px-2">
        <nav
          aria-label={copy.ariaLabel}
          className="glass rounded-pill flex h-15 w-full max-w-[1180px] items-center justify-between gap-3 px-2"
        >
          {/* Loqo */}
          <Link
            href={copy.homeHref}
            className="text-ink inline-flex items-center gap-2.5 no-underline"
          >
            <span
              aria-hidden="true"
              className="bg-ink text-lime rounded-pill inline-flex size-11 items-center justify-center"
            >
              <Icons.Star size={20} />
            </span>
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
              {site.name}
            </span>
          </Link>

          {/* Desktop link qrupu — ≤900px-də gizlənir */}
          <div
            className={cn(
              "rounded-pill hidden items-center gap-0.5 bg-ink/6 p-1",
              bp.links,
            )}
          >
            {copy.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-pill text-ink hover:bg-ink hover:text-paper inline-flex h-9 items-center px-3.5 text-sm font-semibold no-underline transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {langSwitch && (
              <a
                href={langSwitch.href}
                lang={langSwitch.lang}
                hrefLang={langSwitch.lang}
                aria-label={langSwitch.ariaLabel}
                className="rounded-pill text-ink hover:bg-ink hover:text-paper hidden h-9 items-center bg-ink/6 px-3.5 text-sm font-semibold no-underline transition-colors min-[480px]:inline-flex"
              >
                {langSwitch.label}
              </a>
            )}
            <Button href={ctaHref} size="sm" arrow className="text-sm">
              {copy.ctaLabel}
            </Button>
            <CircleButton
              ref={toggleRef}
              aria-label={copy.menuOpenLabel}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen(true)}
              className={bp.hamburger}
            >
              <Icons.Menu size={18} />
            </CircleButton>
          </div>
        </nav>
      </header>

      {/* Mobil tam ekran menyu */}
      <div
        id={menuId}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.ariaLabel}
        hidden={!open}
        className={cn(
          "bg-web-bg fixed inset-0 z-40 flex flex-col p-web-frame-m",
          bp.panel,
          !open && "pointer-events-none",
        )}
      >
        <div className="flex h-15 items-center justify-between px-2">
          <span className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="bg-ink text-lime rounded-pill inline-flex size-11 items-center justify-center"
            >
              <Icons.Star size={20} />
            </span>
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
              {site.name}
            </span>
          </span>
          <CircleButton
            aria-label={copy.menuCloseLabel}
            onClick={() => setOpen(false)}
          >
            <Icons.Close size={18} />
          </CircleButton>
        </div>

        <nav
          aria-label={copy.ariaLabel}
          className="mt-8 flex flex-1 flex-col gap-1 px-2"
        >
          {copy.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-web-h2-m border-web-border text-ink border-b py-4 no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={cn("px-2 pb-4", langSwitch && "flex flex-col gap-3")}>
          {langSwitch && (
            <a
              href={langSwitch.href}
              lang={langSwitch.lang}
              hrefLang={langSwitch.lang}
              aria-label={langSwitch.ariaLabel}
              className="text-ink border-web-border-strong rounded-pill inline-flex h-12 items-center justify-center border-[1.5px] text-[15px] font-semibold no-underline"
            >
              {langSwitch.label}
            </a>
          )}
          <Button
            href={ctaHref}
            arrow
            spread
            onClick={() => setOpen(false)}
          >
            {copy.ctaLabel}
          </Button>
        </div>
      </div>
    </>
  );
}
