# Vishvakarma.OS

<!-- SIRE-FLEET-STATUS:BEGIN -->
## Archived cloud capture (5 Dec 2026)

_This section is generated from the repository and from a cloud capture run. It replaces older status text and is not a release certificate._

| Item | Status |
|---|---|
| Main source at capture | `68289d0` (2026-11-24): docs: point README at SIRE completion and build laws (#221) |
| Stack | react + vite + three |
| Version (package.json) | 1.5.0 |
| Current development | See the GitHub pull request list for up-to-date work; this is a historical capture. |
| Newer work | Some of the latest work may still be in open pull requests, not yet on this branch. |
| Cloud capture | `vishvakarma-os`: Chromium phone-size (412×915) walkthrough 21 s + 4 screenshots; page errors 0, console errors 1 |
| Evidence files | Owner's private Google Drive folder *S.I.R.E. Fleet Evidence 2026-12-05*; SHA-256 hashes listed in the manifest there |
| Real-phone test (Android 17) | NOT RUN: still needs the owner's phone |
| Release | HOLD |
<!-- SIRE-FLEET-STATUS:END -->

Vishvakarma.OS is an iPad-first, browser-native architectural workstation for 2D planning, live 3D review, governance, exports, and AI-assisted design.

## Start here

All application code, documentation, migrations, and development commands live at the repository root.

- **Documentation hub:** [docs/README.md](docs/README.md)
- **Valuation / due diligence:** [docs/handoff/HANDOFF.md](docs/handoff/HANDOFF.md)
- **Official website:** [https://vishvakarmaos.app](https://vishvakarmaos.app)
- **Active hosting:** Cloudflare Pages (`vishvakarma-os`), with `www.vishvakarmaos.app` also configured and active.
- **Hosting and domain verification (8 December 2026):** the Cloudflare custom-domain status is active. This does not certify the latest application build. Use the official website above for all public links.
- **Deployment truth:** verify the current Cloudflare deployment and exact source SHA before describing the current build as live or certified.

## Local development

```bash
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
