"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navigation, navCta, brand } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { setScrollLock } from "./SmoothScroll";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    setScrollLock(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      setScrollLock(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-40 overflow-y-auto bg-white pt-20 lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10">
            <ul className="divide-y divide-navy/10">
              {navigation.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="py-4"
                >
                  <Link href={item.href} onClick={onClose} className="text-2xl font-semibold tracking-tight text-navy">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={onClose} className="inline-block rounded-full border border-navy/10 px-3 py-1.5 text-xs font-medium text-navy/70 hover:border-brand hover:text-brand">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4">
              <Button href={navCta.href} onClick={onClose} arrow magnetic={false} className="w-full">
                {navCta.label}
              </Button>
              <p className="text-xs text-navy/50">{brand.legalName}</p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
