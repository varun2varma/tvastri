"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/ui/icons";

/**
 * No backend is wired yet — submitting opens the visitor's mail client addressed to `email`.
 * Swap `onSubmit` for a real newsletter API call when one exists.
 */
export function NewsletterForm({ email }: { email: string }) {
  const [value, setValue] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <form
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!value) return;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent("Subscribe me to TVASTRI updates")}&body=${encodeURIComponent(value)}`;
        setSent(true);
      }}
    >
      <div className="flex overflow-hidden rounded-lg border border-navy/15 focus-within:border-brand">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your email"
          className="h-11 min-w-0 flex-1 bg-transparent px-3 text-xs text-navy outline-none placeholder:text-navy/40"
        />
        <button type="submit" aria-label="Subscribe" className="grid h-11 w-12 shrink-0 place-items-center bg-brand text-white transition-colors hover:bg-[#0058d6]">
          <ArrowRight width={16} height={16} />
        </button>
      </div>
      <p className="mt-2 h-4 text-[11px] text-navy/55" role="status">
        {sent ? "Opening your email app…" : ""}
      </p>
    </form>
  );
}
