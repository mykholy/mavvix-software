"use client";

import { createWhatsAppHref, getWhatsAppMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/tracking";
import { Locale, WhatsAppIntent } from "@/lib/types";

type TrackedWhatsAppLinkProps = {
  locale: Locale;
  intent: WhatsAppIntent;
  className?: string;
  children: React.ReactNode;
  source: string;
  message?: string;
};

export function TrackedWhatsAppLink({
  locale,
  intent,
  className,
  children,
  source,
  message,
}: TrackedWhatsAppLinkProps) {
  const text = message ?? getWhatsAppMessage(locale, intent);

  return (
    <a
      href={createWhatsAppHref(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent("whatsapp_click", { locale, source, intent })}
    >
      {children}
    </a>
  );
}
