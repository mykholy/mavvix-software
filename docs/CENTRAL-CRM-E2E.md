# Central CRM integration gate

Both repositories are currently public by owner decision. Pull-request CI can check out the pinned backend using default contents-read permission; no cross-repository secret is needed. If visibility changes, use the local procedure below or an explicitly approved scoped read credential. Never expose production environment files, tokens, backups, or customer data. Public Actions logs and artifacts must contain synthetic fixtures only. The backend is pinned to a3f6a305a7e80d7a7eac6d330b54b01b2673502f.

For local execution, install locked Composer dependencies in a trusted backend checkout, run npm ci and npm run build in this website repository, then run:
```sh
MAVVIX_BACKEND_CHECKOUT=/absolute/path/to/mavvix-backend node tests/central-crm-e2e.mjs
```
Use a disposable checkout without production environment files or cached config. The fixture uses a temporary SQLite file, generated credentials, two loopback servers and a test-only fetch adapter. It never weakens the production host allowlist or sends test leads to the real domain. An explicit local HTTP sink tests notification attempts, minimal payload, receipt preservation on provider rejection and deduplication. No actual provider or mailbox delivery is tested. Record the exact run result before claiming integrated readiness. Live deployment, MySQL on the actual host, notifications and existing lead reconciliation remain separate acceptance gates.

Remote intake requires a stable server-only LEADS_SESSION_SECRET of at least 32 characters. Generate it securely and keep it out of source, browser bundles and logs. The fixture verifies signed visitor cookies and separate buckets; production reverse-proxy rate limiting remains recommended because cookies alone do not prevent deliberate resets.
