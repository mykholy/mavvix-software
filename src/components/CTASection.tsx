import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/data/dictionary";
import { localizePath } from "@/lib/i18n";
import { Locale, WhatsAppIntent } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type CTASectionProps = {
  locale: Locale;
  title?: string;
  text?: string;
  intent?: WhatsAppIntent;
};

export function CTASection({ locale, title, text, intent = "general" }: CTASectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="section-pad bg-surface-secondary">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/20 via-white/[0.06] to-teal-400/15 p-7 sm:p-10">
          <h2 className="text-3xl font-black text-white sm:text-4xl">{title ?? dict.home.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300">{text ?? dict.home.ctaText}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedWhatsAppLink
              locale={locale}
              intent={intent}
              source="cta_section"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-4 text-sm font-black text-slate-950 hover:bg-teal-100"
            >
              {dict.common.talkWhatsapp}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </TrackedWhatsAppLink>
            <Link
              href={localizePath(locale, "/contact")}
              className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-4 text-sm font-bold text-white hover:bg-white/[0.06]"
            >
              {dict.common.contactUs}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
