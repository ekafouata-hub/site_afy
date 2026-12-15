"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";
import { AfyLogo } from "@/components/brand/AfyLogo";
import { useTheme } from "@/components/theme/ThemeProvider";
import { navigationLinks, secondaryNavigationLinks } from "@/data/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileOpen) setMobileOpen(false);
    if (moreOpen) setMoreOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileOpen) {
          setMobileOpen(false);
          mobileButtonRef.current?.focus();
        }
        if (moreOpen) {
          setMoreOpen(false);
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileOpen &&
        mobileDrawerRef.current &&
        !mobileDrawerRef.current.contains(e.target as Node) &&
        !mobileButtonRef.current?.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
      if (
        moreOpen &&
        moreRef.current &&
        !moreRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen, moreOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)]/95 shadow-[var(--shadow-subtle)] backdrop-blur-md"
          : "border-b border-[var(--color-border-neutral)]/40 bg-[var(--color-surface-warm)]/90 backdrop-blur-sm"
      }`}
    >
      <div className="container-institutional flex h-[4.85rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-sm transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98]"
          aria-label="Action For Youth Rights (AFY) — Retour à l'accueil"
        >
          <AfyLogo variant={theme === "dark" ? "dark" : "light"} size="sm" />
        </Link>

        {/* Navigation principale desktop avec animations au survol et au clic */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative inline-flex items-center rounded-[var(--radius-control)] px-3.5 py-2 font-display text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.96] ${
                  active
                    ? "bg-[var(--color-brand-violet-soft)] text-[var(--color-brand-violet)]"
                    : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink-charcoal)]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-3 right-3 h-[2.5px] rounded-full bg-[var(--color-brand-orange)] transition-transform duration-250 origin-left ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}

          {/* Sous-menu Ressources / Contact */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-controls="header-more-menu"
              onClick={() => setMoreOpen((v) => !v)}
              className={`group relative inline-flex items-center gap-1 rounded-[var(--radius-control)] px-3.5 py-2 font-display text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96] ${
                moreOpen || isActive("/galerie") || isActive("/contact")
                  ? "bg-[var(--color-brand-violet-soft)] text-[var(--color-brand-violet)]"
                  : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink-charcoal)]"
              }`}
            >
              <span>Plus</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  moreOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute bottom-1 left-3 right-3 h-[2.5px] rounded-full bg-[var(--color-brand-orange)] transition-transform duration-250 origin-left ${
                  moreOpen || isActive("/galerie") || isActive("/contact")
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </button>

            {moreOpen && (
              <div
                id="header-more-menu"
                role="menu"
                className="absolute right-0 mt-2 w-52 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-1.5 shadow-[var(--shadow-elevated)]"
              >
                {secondaryNavigationLinks
                  .filter((l) => l.href !== "/s-engager")
                  .map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`block rounded-[var(--radius-control)] px-3.5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                        isActive(link.href)
                          ? "bg-[var(--color-brand-violet-soft)] text-[var(--color-brand-violet)]"
                          : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink-charcoal)]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
              </div>
            )}
          </div>
        </nav>

        {/* Bouton thème Clair/Sombre + CTA principal + Menu mobile */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Passer en mode clair"
                : "Passer en mode sombre"
            }
            title={
              theme === "dark"
                ? "Mode clair"
                : "Mode sombre"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-brand-orange)] hover:text-[var(--color-brand-orange)] active:scale-95"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/s-engager"
            className="afy-action-btn hidden items-center gap-1.5 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-[var(--color-brand-orange-hover)] sm:inline-flex"
          >
            <span>S&apos;engager</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] transition-colors hover:bg-[var(--color-surface-soft)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile accessible */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[4.85rem] bottom-0 z-50 bg-black/50 backdrop-blur-[2px] lg:hidden">
          <div
            ref={mobileDrawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation mobile"
            className="max-h-full overflow-y-auto border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] px-5 py-6 shadow-[var(--shadow-elevated)]"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1.5">
              {[
                ...navigationLinks,
                ...secondaryNavigationLinks.filter((l) => l.href !== "/s-engager"),
              ].map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[46px] items-center justify-between rounded-[var(--radius-control)] px-4 py-2.5 text-base font-semibold transition-all active:scale-[0.98] ${
                      active
                        ? "bg-[var(--color-brand-violet-soft)] text-[var(--color-brand-violet)]"
                        : "text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[var(--color-brand-orange)]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[var(--color-border-neutral)] pt-5">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-charcoal)]"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-4 w-4 text-[var(--color-brand-orange)]" />
                    <span>Activer le mode clair</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[var(--color-brand-violet)]" />
                    <span>Activer le mode sombre</span>
                  </>
                )}
              </button>

              <Link
                href="/s-engager"
                className="afy-action-btn flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-3 font-display text-sm font-bold text-white"
              >
                <span>Nous rejoindre / S&apos;engager</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
