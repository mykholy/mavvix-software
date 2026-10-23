"use client";

import { Check, Copy, Facebook, Linkedin, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/lib/types";

type ArticleShareProps = {
  locale: Locale;
  url: string;
  title: string;
};

export function ArticleShare({ locale, url, title }: ArticleShareProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const ar = locale === "ar";
  const text = title + " " + url;
  const whatsapp = "https://wa.me/?text=" + encodeURIComponent(text);
  const linkedin = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url);
  const facebook = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  async function nativeShare() {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title, url });
    } catch (error) {
      // Closing the share sheet is not a submission failure.
      if ((error as Error)?.name !== "AbortError") setStatus("error");
    }
  }

  return (
    <nav aria-label={ar ? "مشاركة المقال" : "Share article"} className="mt-7 rounded-xl border border-[var(--card-border)] bg-[var(--surface-accent)] p-4">
      <div className="flex flex-wrap items-center gap-3">
        <p className="me-auto text-sm font-bold text-[var(--foreground)]">
          <Share2 aria-hidden="true" className="me-2 inline-block size-4" />
          {ar ? "شارك الدليل" : "Share this guide"}
        </p>
        <button type="button" onClick={copyLink} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--card-border)] px-3 py-2 text-sm font-semibold text-[var(--foreground)] hover:opacity-80">
          {status === "copied" ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          {status === "copied" ? (ar ? "تم النسخ" : "Copied") : (ar ? "نسخ الرابط" : "Copy link")}
        </button>
        <button type="button" onClick={nativeShare} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--card-border)] px-3 py-2 text-sm font-semibold text-[var(--foreground)] hover:opacity-80">
          <Share2 aria-hidden="true" size={16} />{ar ? "المشاركة" : "Share"}
        </button>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={ar ? "مشاركة على واتساب" : "Share on WhatsApp"} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--card-border)] px-3 py-2 text-sm text-[var(--foreground)] hover:opacity-80">
          <MessageCircle aria-hidden="true" size={17} />WhatsApp
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={ar ? "مشاركة على لينكدإن" : "Share on LinkedIn"} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--card-border)] px-3 py-2 text-sm text-[var(--foreground)] hover:opacity-80">
          <Linkedin aria-hidden="true" size={17} />LinkedIn
        </a>
        <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label={ar ? "مشاركة على فيسبوك" : "Share on Facebook"} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--card-border)] px-3 py-2 text-sm text-[var(--foreground)] hover:opacity-80">
          <Facebook aria-hidden="true" size={17} />Facebook
        </a>
      </div>
      <p role="status" aria-live="polite" className="mt-2 text-xs text-[var(--ui-muted)]">
        {status === "error" ? (ar ? "المشاركة غير متاحة في المتصفح الحالي؛ جرب الروابط المباشرة." : "Sharing is unavailable in this browser. Use a direct link instead.") : ""}
      </p>
    </nav>
  );
}
