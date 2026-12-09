# Vishvakarma.OS

Vishvakarma.OS is an iPad-first, browser-native architectural workstation for 2D planning, live 3D review, governance, exports, and AI-assisted design.

## Start here

All application code, documentation, migrations, and development commands live at the repository root.

- **Documentation hub:** [docs/README.md](docs/README.md)
- **Valuation / due diligence:** [docs/handoff/HANDOFF.md](docs/handoff/HANDOFF.md)
- **Canonical production target:** https://vishvakarma-os.app
- **Deployment truth:** confirm which host is serving https://vishvakarma-os.app and record that exact source SHA before calling a build live or certified. [Current production architecture](docs/CURRENT_PRODUCTION_ARCHITECTURE.md) (13 June 2026) names that domain as the canonical origin and https://vishvakarma-os.vercel.app as a fallback alias. [The deployment runbook](docs/operations/DEPLOYMENT_RUNBOOK.md) and [Cloudflare Pages certification](docs/release/CLOUDFLARE_PRODUCTION_CERTIFICATION.md) still describe a Pages path. The repository contains both `vercel.json` and `wrangler.jsonc`. Those documents disagree, so neither host is assumed from this README.

## Local development

Use Node.js 20 or newer below 25 (`.nvmrc` is 20; this studio runs Node 22) and pnpm 9.15.0 through `corepack pnpm`. The image default `pnpm` is 10.33.4 and is the wrong major for this lockfile. The default branch is `main`.

```bash
git clone https://github.com/brysonandtiff-ops/vishvakarma-os.git
cd vishvakarma-os
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm run dev
```

## Verification policy

Repository workflows can run automated verification gates, but they are not the release authority. Current certification requires S.I.R.E. evidence tied to the exact candidate SHA, including the relevant build, browser, accessibility, security, runtime, deployment, provenance, and independent-verification gates. Historical green workflow results remain historical after the repository advances.

```bash
pnpm run verify:ci
PLAYWRIGHT_BROWSERS=all pnpm run test:e2e
pnpm run test:e2e:a11y
pnpm run test:e2e:perf
pnpm run release:gates:strict
pnpm run launch:evidence:strict
```

Phone MFA remains an explicit paid-control exception until an SMS provider, recovery flow, and recurring Advanced MFA Phone cost are approved. TOTP and leaked-password protection are required controls.

---

## S.I.R.E. completion & build laws

This repository follows S.I.R.E. Canonical Step Building Laws (**FIND → PLAN → BUILD → TEST → SHOW → HARDEN → PROVE → FINISH**).

See [`docs/SIRE_COMPLETION_AND_BUILD_LAWS.md`](docs/SIRE_COMPLETION_AND_BUILD_LAWS.md) for this product’s completion plan, Dev GO / lightning / AXIOM operator pointers, and honest HOLD vocabulary. Do not treat clean git as product certification.
