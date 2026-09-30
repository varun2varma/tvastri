"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { navigation, navCta, type NavItem } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ChevronDown, MenuIcon, CloseIcon, SearchIcon } from "@/components/ui/icons";
import { SearchDialog } from "./SearchDialog";
import { MobileMenu } from "./MobileMenu";

function DesktopItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hasMenu = !!item.children;

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = `relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold transition-colors ${
    active ? "text-brand" : "text-navy hover:text-brand"
  }`;

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={hasMenu ? show : undefined}
      onMouseLeave={hasMenu ? hide : undefined}
      onBlur={hasMenu ? (e) => !wrapRef.current?.contains(e.relatedTarget as Node) && setOpen(false) : undefined}
    >
      {hasMenu ? (
        <button type="button" className={linkClass} aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((o) => !o)} onFocus={undefined}>
          {item.label}
          <ChevronDown className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      ) : (
        <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
          {item.label}
        </Link>
      )}
      <AnimatePresence>
        {hasMenu && open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-3"
          >
            <div className="rounded-2xl border border-navy/10 bg-white p-2 shadow-[0_24px_60px_-24px_rgb(3_28_50/0.35)]">
              {item.children!.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-brand/5 focus-visible:bg-brand/5"
                >
                  <span className="text-[13px] font-semibold text-navy group-hover:text-brand">{c.label}</span>
                  {c.description && <span className="mt-0.5 text-xs leading-snug text-navy/55">{c.description}</span>}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState<{ open: boolean; path: string }>({ open: false, path: pathname });
  // The menu belongs to the route it was opened on, so navigating closes it without an effect.
  const menuOpen = menuState.open && menuState.path === pathname;
  const setMenuOpen = (fn: boolean | ((o: boolean) => boolean)) =>
    setMenuState((s) => ({ open: typeof fn === "function" ? fn(s.open && s.path === pathname) : fn, path: pathname }));
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeMenu = useCallback(() => setMenuState((s) => ({ ...s, open: false })), []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[height,background-color,box-shadow,backdrop-filter] duration-500 ease-precise ${
          scrolled ? "h-16 border-b border-navy/[0.07] bg-white/85 backdrop-blur-md" : "h-20 bg-white/0"
        }`}
      >
        <div className="container-x flex h-full items-center justify-between gap-6">
          <Logo variant="wordmark" width={scrolled ? 132 : 148} href="/" priority className="shrink-0 transition-all duration-500" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navigation.map((item) => (
                <DesktopItem key={item.label} item={item} active={pathname === item.href || pathname.startsWith(item.href + "/")} />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="grid h-10 w-10 place-items-center rounded-full text-navy transition-colors hover:bg-brand/5 hover:text-brand"
            >
              <SearchIcon />
            </button>
            <div className="hidden sm:block">
              <Button href={navCta.href} size="md" arrow>
                {navCta.label}
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full text-navy transition-colors hover:bg-brand/5 lg:hidden"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  );
}
