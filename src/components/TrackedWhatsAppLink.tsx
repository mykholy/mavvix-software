import { createWhatsAppHref, getWhatsAppMessage } from "@/lib/whatsapp";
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
      data-track-event="whatsapp_click"
      data-track-locale={locale}
      data-track-source={source}
      data-track-intent={intent}
    >
      {children}
    </a>
  );
}
