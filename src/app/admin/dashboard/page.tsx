import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cookieName, validSession } from "@/lib/leads/auth.mjs";
import { AdminShell } from "@/components/AdminShell";
import { AdminDashboard } from "@/components/AdminDashboard";
export const dynamic = "force-dynamic";
export default async function DashboardPage() {
  if (process.env.LEADS_STORAGE === "remote_api") redirect("/admin/login");
  if (!validSession((await cookies()).get(cookieName)?.value)) redirect("/admin/login");
  return <AdminShell><AdminDashboard/></AdminShell>;
}
