import { createHash } from 'node:crypto';
export const privateHeaders = { 'Cache-Control': 'private, no-store, max-age=0', 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Vary': 'Cookie', 'X-Content-Type-Options': 'nosniff' };
export function json(data, status = 200, headers = {}) { return Response.json(data, { status, headers: { ...privateHeaders, ...headers } }); }
export function sameOrigin(request, required = false) {
  const origin = request.headers.get('origin');
  if (!origin) return !required;
  try {
    const expected = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
    return new URL(origin).origin === new URL(expected).origin;
  } catch { return false; }
}
export async function readJson(request, maximum = 16384) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw Object.assign(new Error('Unsupported content type'), { status: 415 });
  if (Number(request.headers.get('content-length') || 0) > maximum) throw Object.assign(new Error('Request too large'), { status: 413 });
  const reader = request.body?.getReader();
  if (!reader) throw Object.assign(new Error('Invalid JSON'), { status: 400 });
  let length = 0; const chunks = [];
  try {
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      length += value.byteLength;
      if (length > maximum) { await reader.cancel(); throw Object.assign(new Error('Request too large'), { status: 413 }); }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (e) { if (e.status) throw e; throw Object.assign(new Error('Invalid JSON'), { status: 400 }); }
}
export function payloadHash(type, data) { return createHash('sha256').update(JSON.stringify({ type, data })).digest('hex'); }
export function csvCell(value) {
  const text = String(value ?? '');
  const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}
