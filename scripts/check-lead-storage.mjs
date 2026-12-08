import { adminConfigured, storageConfigured, getStore } from '../src/lib/leads/store.mjs';
import { controlApiConfigured, controlApiHealth } from '../src/lib/leads/control-api.mjs';
import { notificationsConfigured } from '../src/lib/leads/notifications.mjs';
try {
  if (process.env.LEADS_INTAKE_ENABLED !== 'true') throw new Error('Intake is disabled');
  if (process.env.LEADS_STORAGE === 'remote_api') {
    if (!controlApiConfigured()) throw new Error('Central CRM configuration incomplete');
    if (!(await controlApiHealth())) throw new Error('Central CRM public health unavailable');
    console.log('PASS central CRM configuration and public health; authenticated write/receipt and persistence remain unverified.');
  } else {
    if (!storageConfigured() || !adminConfigured()) throw new Error('Local storage/admin configuration incomplete');
    if (!(await (await getStore()).health())) throw new Error('Local storage health unavailable');
    console.log('PASS local storage/schema and admin configuration; no lead inserted.');
  }
  console.log('Email notification configuration: '+(notificationsConfigured()?'configured':'not configured')+'; delivery unverified.');
  console.log('Complete staging write/read/redeploy and notification acceptance before launch.');
} catch(error) {
  console.error('FAIL lead readiness: '+(error instanceof Error && ['Intake is disabled','Central CRM configuration incomplete','Central CRM public health unavailable','Local storage/admin configuration incomplete','Local storage health unavailable'].includes(error.message)?error.message:'Storage operation unavailable')+'. No secret or customer data logged.');
  process.exitCode=1;
}
