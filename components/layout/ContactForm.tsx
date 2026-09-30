"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/ui/icons";

/** No backend yet: submitting opens the visitor's mail app addressed to `email`. Wire to an API route when ready. */
export function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);
  const field = "mt-1.5 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-brand";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent("New enquiry from tvastri website")}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-navy">
          Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-xs font-semibold text-navy">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
      </div>
      <label className="block text-xs font-semibold text-navy">
        How can we help?
        <textarea name="message" required rows={6} className={field} placeholder="Describe the challenge…" />
      </label>
      <button type="submit" className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-white transition-colors hover:bg-[#0058d6]">
        Send message
        <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
      </button>
      <p role="status" className="min-h-5 text-xs text-navy/55">
        {sent ? "Opening your email app to send this message…" : ""}
      </p>
    </form>
  );
}
