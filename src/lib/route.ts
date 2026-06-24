import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { Locale } from "@/lib/types";

export type LocaleParams = Promise<{ locale: string }>;

export async function resolveLocale(params: LocaleParams): Promise<Locale> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return locale;
}
