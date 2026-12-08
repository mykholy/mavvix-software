import { AdminLogin } from "@/components/AdminLeads";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ShieldCheck, Building2 } from "lucide-react";
export const dynamic = "force-dynamic";
export default function LoginPage() {
  if (process.env.LEADS_STORAGE !== "remote_api") return <AdminLogin />;
  return <main data-crm-provider="remote_api" className="grid min-h-dvh place-items-center bg-[#08132D] px-4 py-10" dir="rtl">
    <section aria-labelledby="central-crm-title" className="w-full max-w-xl overflow-hidden rounded-[28px] border border-white/15 bg-white shadow-2xl">
      <div className="bg-[#102744] p-6 sm:p-8"><Image src="/brand/logo-dark.png" alt="Mavvix Software" width={260} height={64} className="h-auto w-40"/><p className="mt-4 text-xs font-bold tracking-wide text-cyan-200" dir="ltr">CENTRAL CRM / OPERATIONS</p></div>
      <div className="space-y-5 p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Building2 aria-hidden="true"/></span>
        <h1 id="central-crm-title" className="text-2xl font-black leading-relaxed text-[#08132D]">إدارة العملاء على النظام المركزي</h1>
        <p className="text-sm leading-8 text-slate-700">الموقع مهيأ لإرسال الطلبات إلى نظام إدارة العملاء المركزي. راجع الطلبات وحالاتها من لوحة الإدارة المركزية، وليس من قاعدة بيانات الموقع المحلية.</p>
        <a href="https://dash.mavvix.com/admin" className="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-[#0954D5] px-4 py-3 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">فتح لوحة الإدارة المركزية <ArrowUpLeft size={19} aria-hidden="true"/></a>
        <p className="flex items-start gap-2 rounded-xl bg-slate-100 p-3 text-xs leading-6 text-slate-700"><ShieldCheck size={19} className="shrink-0" aria-hidden="true"/>هذا التوجيه مبني على إعداد التخزين فقط، ولا يؤكد وصول الطلبات أو صحة الاتصال. سجّل الدخول في النظام المركزي مباشرة.</p>
        <Link href="/ar" className="inline-flex min-h-11 items-center font-bold text-blue-700">العودة إلى الموقع</Link>
      </div>
    </section>
  </main>;
}
