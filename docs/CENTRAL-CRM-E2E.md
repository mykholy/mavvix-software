# Central CRM integration gate

The two repositories are private. The manual workflow requires MAVVIX_BACKEND_READ_TOKEN with contents-read access limited to mavvix-backend; no production token or secret is needed. Do not make either repository public. No token is stored in source. The backend is pinned to e42cc3aeccb3bfa2df86d9317330afe4b6d24d9d.

For local execution, install locked Composer dependencies in a trusted backend checkout, run npm ci and npm run build in this website repository, then run:
```sh
MAVVIX_BACKEND_CHECKOUT=/absolute/path/to/mavvix-backend node tests/central-crm-e2e.mjs
```
Use a disposable checkout without production environment files or cached config. The fixture uses a temporary SQLite file, generated credentials, two loopback servers and a test-only fetch adapter. It never weakens the production host allowlist or sends test leads to the real domain. No email delivery is tested. Record the exact run result before claiming integrated readiness. Live deployment, MySQL on the actual host, notifications and existing lead reconciliation remain separate acceptance gates.
