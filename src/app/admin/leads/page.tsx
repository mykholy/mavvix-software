import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cookieName, validSession } from "@/lib/leads/auth.mjs";
import { AdminLeads } from "@/components/AdminLeads";
import { AdminShell } from "@/components/AdminShell";
export const dynamic = "force-dynamic";
export default async function LeadsPage() {
  if (!validSession((await cookies()).get(cookieName)?.value)) redirect("/admin/login");
  return <AdminShell><AdminLeads /></AdminShell>;
}
