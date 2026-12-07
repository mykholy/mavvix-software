import type { Metadata } from "next";
import "../globals.css";
import { arabicFont, englishFont } from "@/lib/fonts";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://mavvix.com"), title: "Mavvix · لوحة الإدارة", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <html className={arabicFont.variable + " " + englishFont.variable} lang="ar" dir="rtl" data-theme="light"><body className="min-h-dvh bg-[#f4f7fb] text-[#11213a]">{children}</body></html>;
}
