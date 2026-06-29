import type { Metadata } from "next";
import { LegalDocumentContent } from "@/components/LegalDocumentContent";
import { legalContent } from "@/data/legal";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.refundPolicy);
}

export default async function RefundPolicyPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);

  return <LegalDocumentContent locale={locale} content={legalContent.refundPolicy} />;
}
