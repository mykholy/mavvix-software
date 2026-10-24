import { actorHash, adminConfigured, getStore } from "@/lib/leads/store.mjs";
import { createSession, sessionCookie, verifyPassword } from "@/lib/leads/auth.mjs";
import { json, readJson, sameOrigin } from "@/lib/leads/http.mjs";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request, true)) return json({ ok: false }, 403);
  if (!adminConfigured()) return json({ ok: false, error: "Administration is not configured" }, 503);
  try {
    const store = await getStore();
    const actor = actorHash(request.headers);
    if (!(await store.limit("login:" + actor, 10, 15 * 60_000)) || !(await store.limit("login:global", 100, 15 * 60_000))) return json({ ok: false, error: "Try again later" }, 429, { "Retry-After": "900" });
    const body = await readJson(request, 1024);
    if (!(await verifyPassword(body?.password))) return json({ ok: false, error: "Invalid credentials" }, 401);
    return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(createSession()) });
  } catch { return json({ ok: false, error: "Sign-in unavailable" }, 503); }
}
export async function DELETE(request: Request) {
  if (!sameOrigin(request, true)) return json({ ok: false }, 403);
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie("", 0) });
}
