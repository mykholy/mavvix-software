// Optional server-side lead notification. Never expose provider credentials to the browser.
// Delivery is best-effort: persistence succeeds independently of third-party email availability.
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const clean = (value, length = 140) => String(value || "").replace(/[\r\n\x00-\x1f]/g, " ").slice(0, length).trim();

export function notificationsConfigured() {
  return Boolean(
    process.env.LEADS_NOTIFY_RESEND_KEY?.startsWith("re_") &&
    emailPattern.test(process.env.LEADS_NOTIFY_TO || "") &&
    emailPattern.test(process.env.LEADS_NOTIFY_FROM || "")
  );
}

export async function notifyNewLead(record) {
  if (!notificationsConfigured()) return { status: "not_configured" };
  // Include only fields required to triage, never full free-form project descriptions.
  const name = clean(record.data?.name, 100);
  const service = clean(record.data?.requestedService || record.data?.need, 140);
  const type = record.lead_type === "partner" ? "شراكة" : record.data?.requestedService === "Referral partner application" ? "طلب مسوق بالعمولة" : "طلب خدمة";
  const text = [
    "تم تسجيل استفسار جديد على موقع Mavvix",
    "النوع: " + type,
    "الاسم: " + name,
    "الخدمة: " + service,
    "رقم الطلب: " + clean(record.id, 70),
    "افتح لوحة الإدارة لمراجعة بيانات التواصل: " + (process.env.LEADS_STORAGE === "remote_api" ? "https://dash.mavvix.com/admin" : "https://mavvix.com/admin/leads"),
    "لا ترد على هذه الرسالة الآلية؛ استخدم بيانات التواصل في لوحة العملاء."
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.LEADS_NOTIFY_RESEND_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEADS_NOTIFY_FROM,
        to: [process.env.LEADS_NOTIFY_TO],
        subject: "Mavvix | " + type + " جديد",
        text,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(4500),
    });
    return { status: response.ok ? "sent" : "failed" };
  } catch {
    return { status: "failed" };
  }
}
