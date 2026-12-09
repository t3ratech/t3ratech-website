# ISSUES — open defects and blockers

> Single list of known gaps. Keep it current; link evidence, never secrets.

## Cryptography & post-quantum readiness (audit 2026-12-04)

Read-only audit; full evidence in `~/.t3rnel/vault/pq-crypto-readiness-audit-2026-12-04.md`.

| ID | Area | Issue | Status | Migration / target / perf note |
|----|------|-------|--------|-------------------------------|
| W-01 | TLS | None — live probe 2026-12-04: `t3ratech.co.zw` on Cloud Run negotiates `X25519MLKEM768` (hybrid ML-KEM-768 + X25519), TLS 1.3, Let's Encrypt cert. Transport is already post-quantum. | VERIFIED | No action. Re-verify if the site ever moves off Cloud Run (e.g. to GitHub Pages via `.github/workflows/gh-pages.yml`) — the Pages edge must be re-probed for ML-KEM support. |
| W-02 | Code | No cryptographic code exists in this repo (static React/Vite marketing site; verified by full-repo scan). No hashing, signing, or encryption to migrate. | VERIFIED | Nothing to migrate. If forms or accounts are ever added, use platform/argon2-grade hashing — do not hand-roll. |
| W-03 | Headers | No `public/_headers` — site serves without explicit HSTS, CSP, `X-Content-Type-Options`, or `Referrer-Policy`. | OPEN | Cheap fix, zero perf cost: add `public/_headers` (Cloud Run/nginx path may need equivalent `add_header` in `nginx.conf.template` since `_headers` is a Pages/Workers convention — confirm which layer serves). |
| W-04 | DNS/TLS | Apex + `www` covered by Cloud Run domain mapping with Google-managed certs; renewal is automatic. | VERIFIED | Watch only: Google-managed certs renew ~every 60 days; alert if `curl -sI https://t3ratech.co.zw` ever fails cert validation. |
