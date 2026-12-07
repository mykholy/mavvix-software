export type LeadData = {
  name: string; phone?: string; email?: string; requestedService?: string; need?: string;
  description?: string; brief?: string; agency?: string; budget?: string;
  preferredContact?: string; preferredChannel?: string;
  attribution?: { utmSource?: string; utmCampaign?: string; landingPage?: string };
};
export type LeadRecord = { id: string; request_key: string; payload_hash: string; lead_type: string; data: LeadData; created_at: string };
export type StoredLead = Omit<LeadRecord, "request_key" | "payload_hash"> & { status: string };
export class StoreError extends Error { code: string; constructor(code: string); }
export const statuses: string[];
export function supabaseConfig(): { url: string; key: string; serverKey: boolean };
export function storageConfigured(): boolean;
export function adminConfigured(): boolean;
export function actorHash(headers: Headers): string;
export function newRecord(type: string, data: LeadData, requestKey: string, hash: string): LeadRecord;
export function getStore(): Promise<{
  health(): Promise<boolean>; limit(key: string, maximum: number, window: number): Promise<boolean>;
  put(record: LeadRecord, actor: string): Promise<{ id: string; duplicate: boolean }>;
  list(options?: { status?: string; kind?: string; offset?: number; limit?: number }): Promise<StoredLead[]>;
  update(id: string, status: string): Promise<boolean>;
}>;
