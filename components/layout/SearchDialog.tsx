"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { searchIndex } from "@/data/site";
import { SearchIcon, CloseIcon } from "@/components/ui/icons";
import { setScrollLock } from "./SmoothScroll";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return searchIndex.slice(0, 6);
    return searchIndex.filter((i) => `${i.label} ${i.description ?? ""}`.toLowerCase().includes(term));
  }, [q]);

  useEffect(() => {
    if (!open) return;
    setScrollLock(true);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      setScrollLock(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-navy/40 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search TVASTRI"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <form
              className="flex items-center gap-3 border-b border-navy/10 px-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (results[0]) {
                  router.push(results[0].href);
                  onClose();
                }
              }}
            >
              <SearchIcon className="text-navy/50" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search solutions, case studies, pages…"
                aria-label="Search"
                className="h-14 flex-1 bg-transparent text-[15px] text-navy outline-none placeholder:text-navy/40"
              />
              <button type="button" onClick={onClose} aria-label="Close search" className="rounded-md p-1.5 text-navy/60 hover:text-navy">
                <CloseIcon width={18} height={18} />
              </button>
            </form>
            <ul className="max-h-[50vh] overflow-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-navy/60">No matches for “{q}”.</li>}
              {results.map((r) => (
                <li key={r.href + r.label}>
                  <Link
                    href={r.href}
                    onClick={onClose}
                    className="flex flex-col rounded-lg px-3 py-2.5 transition-colors hover:bg-brand/5 focus-visible:bg-brand/5"
                  >
                    <span className="text-sm font-medium text-navy">{r.label}</span>
                    {r.description && <span className="text-xs text-navy/55">{r.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
