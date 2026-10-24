import { adminConfigured, storageConfigured, getStore } from '../src/lib/leads/store.mjs';
try {
  if (!storageConfigured() || !adminConfigured()) throw new Error();
  if (!(await (await getStore()).health())) throw new Error();
  console.log('PASS storage connectivity/schema and admin configuration; no lead inserted. Complete a write/read/redeploy acceptance test before launch.');
} catch { console.error('FAIL lead storage/admin configuration or connectivity. Check server environment and migration. No secret or customer data logged.');process.exitCode=1; }
