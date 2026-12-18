"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { NAV_LINKS, SITE } from "@/lib/site";

const MOBILE_MENU_ID = "menu-principal-mobile";

/** Vrai si le lien correspond à la page courante (ou à une de ses sous-pages). */
function isLinkActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * En-tête collant du site : logo, navigation, action principale.
 * Sous 1024 px, la navigation se replie dans un menu déroulant.
 */
export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Échap referme le menu mobile.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ligne bg-creme">
      <div className="conteneur flex h-[var(--header-height)] items-center gap-5">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label={`${SITE.name}, retour à l'accueil`}
          className="shrink-0"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden flex-1 items-center justify-center gap-[34px] lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "py-3 font-display text-[15px] font-semibold tracking-normal whitespace-nowrap transition-colors duration-200",
                  active ? "text-royal" : "text-marine hover:text-royal",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <PremiumButton
            href="/diagnostic"
            size="sm"
            withArrow
            className="hidden sm:inline-flex"
          >
            Estimer mes revenus
          </PremiumButton>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            className="flex size-[46px] cursor-pointer items-center justify-center rounded-xl border border-input bg-white text-marine lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={22} strokeWidth={2} />
            ) : (
              <Menu aria-hidden="true" size={22} strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      <div
        id={MOBILE_MENU_ID}
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-b border-ligne bg-creme shadow-lg shadow-marine/15 lg:hidden"
      >
        <nav
          aria-label="Navigation principale, menu mobile"
          className="conteneur flex flex-col pt-2 pb-6"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b border-ligne py-4 font-display text-xl font-semibold tracking-normal",
                  active ? "text-royal" : "text-marine",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <PremiumButton
            href="/diagnostic"
            size="lg"
            withArrow
            className="mt-6 w-full"
          >
            Estimer mes revenus
          </PremiumButton>
        </nav>
      </div>
    </header>
  );
}
