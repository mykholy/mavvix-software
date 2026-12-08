"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type FloatingWhatsAppButtonProps = {
  locale: Locale;
};

export function FloatingWhatsAppButton({ locale }: FloatingWhatsAppButtonProps) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  // Conversion pages and portfolio previews prioritize their dedicated inline CTAs.
  if (/^\/(ar|en)\/(campaigns\/[^/]+|referral-partners|portfolio)\/?$/.test(pathname ?? "")) return null;

  return (
    <TrackedWhatsAppLink
      locale={locale}
      intent="general"
      source="floating_whatsapp"
      className="fixed bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-black text-slate-950 shadow-[0_20px_60px_rgba(37,211,102,0.35)] transition hover:translate-y-[-2px] ltr:right-4 rtl:left-4"
    >
      <MessageCircle aria-hidden="true" className="size-5" />
      <span className="hidden sm:inline">{dict.common.talkWhatsapp}</span>
      <span className="sm:hidden">{locale === "ar" ? "واتساب" : "WhatsApp"}</span>
    </TrackedWhatsAppLink>
  );
}
