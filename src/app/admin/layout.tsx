import type { Metadata } from "next";
import "../globals.css";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://mavvix.com"), title: "Mavvix · إدارة العملاء", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl" data-theme="light"><body className="min-h-dvh bg-slate-100 text-slate-900"><main className="mx-auto max-w-6xl px-4 py-10">{children}</main></body></html>;
}
