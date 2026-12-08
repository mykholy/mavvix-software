import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cookieName, validSession } from "@/lib/leads/auth.mjs";
import { AdminLeads } from "@/components/AdminLeads";
import { AdminShell } from "@/components/AdminShell";
export const dynamic = "force-dynamic";
export default async function LeadsPage({searchParams}:{searchParams:Promise<{kind?:string|string[];status?:string|string[]}>}) {
  if (process.env.LEADS_STORAGE === "remote_api") redirect("/admin/login");
  if (!validSession((await cookies()).get(cookieName)?.value)) redirect("/admin/login");
  const params=await searchParams;
  const kind=typeof params.kind==='string'&&['customer','agency','referral'].includes(params.kind)?params.kind:'';
  const status=typeof params.status==='string'&&['new','contacted','qualified','won','lost'].includes(params.status)?params.status:'';
  return <AdminShell><AdminLeads key={kind+':'+status} initialKind={kind} initialStatus={status}/></AdminShell>;
}
