# Vishvakarma.OS Documentation

**Product version:** v1.5.0  
**Last reviewed:** 2026-07-16  
**Official website:** [https://vishvakarmaos.app](https://vishvakarmaos.app)  
**Hosting:** Cloudflare Pages (`vishvakarma-os`) — custom domain verified active on 2026-12-08.  

Central documentation hub for Vishvakarma.OS — an iPad-first, browser-native architectural workstation with governance, billing, and AI-assisted design tools.

**Current production backend:** Supabase (Auth, Postgres/RLS, Storage). See [CURRENT_PRODUCTION_ARCHITECTURE.md](./CURRENT_PRODUCTION_ARCHITECTURE.md).

All application code, migrations, documentation, and development commands live at the repository root.

## Choose your path

### New developer

1. [developer/ONBOARDING.md](./developer/ONBOARDING.md) — setup and first change
2. [developer/ARCHITECTURE.md](./developer/ARCHITECTURE.md) — SPA, Supabase gateways, module graph
3. [developer/API.md](./developer/API.md) — persistence facade and serverless routes
4. [developer/TESTING.md](./developer/TESTING.md) — Vitest and Playwright
5. [developer/CI_CD.md](./developer/CI_CD.md) — local verification and deployment policy
6. [CONTRIBUTING.md](../CONTRIBUTING.md) — PR expectations

Deep dive: [handoff/03-architecture-and-data-flow.md](./handoff/03-architecture-and-data-flow.md)

### Operator / DevOps

1. [operations/README.md](./operations/README.md) — operations portal
2. [release/CLOUDFLARE_PRODUCTION_CERTIFICATION.md](./release/CLOUDFLARE_PRODUCTION_CERTIFICATION.md) — Cloudflare release gates (use the official domain above; older origin examples require reconciliation)
3. [operations/INCIDENT_RESPONSE.md](./operations/INCIDENT_RESPONSE.md) — severity and escalation
4. [release/OPERATOR_CHECKLIST.md](./release/OPERATOR_CHECKLIST.md) — launch gates
5. Cloudflare Pages project settings — production environment configuration (do not use retired hosting instructions).

### End user

1. [user/README.md](./user/README.md) — user portal index
2. [user/GETTING_STARTED.md](./user/GETTING_STARTED.md) — account, first project, editor tour
3. [user/WORKFLOWS.md](./user/WORKFLOWS.md) — common tasks
4. [user/TOOL_REFERENCE.md](./user/TOOL_REFERENCE.md) — editor tools
5. [user/BILLING_AND_PLANS.md](./user/BILLING_AND_PLANS.md) — plans and billing

### Due diligence / acquisition

1. [handoff/HANDOFF.md](./handoff/HANDOFF.md) — master index
2. [handoff/CHATGPT_HANDOFF.md](./handoff/CHATGPT_HANDOFF.md) — AI context
3. [SOFTWARE_INVENTORY.md](./SOFTWARE_INVENTORY.md) — technical inventory
4. [PRODUCT_CAPABILITIES.md](./PRODUCT_CAPABILITIES.md) — audited feature brief

Regenerate inventories with `pnpm run handoff:generate`.

### AI assistants

Start with [AGENTS.md](../AGENTS.md), then use the handoff documents and repository-root tooling. Do not enter or reference the retired `vishvakarma-os-live/` wrapper path.

## Current state references

| Document | Description |
|---|---|
| [CURRENT_PRODUCTION_ARCHITECTURE.md](./CURRENT_PRODUCTION_ARCHITECTURE.md) | Supabase production architecture |
| [SOFTWARE_INVENTORY.md](./SOFTWARE_INVENTORY.md) | Technical inventory |
| [PRODUCT_CAPABILITIES.md](./PRODUCT_CAPABILITIES.md) | Audited feature brief |
| [handoff/appendices/](./handoff/appendices/) | Generated routes, environment, schema, and test appendices |

## Specifications and governance

| Document | Description |
|---|---|
| [roadmap/WORLD_CLASS_PLAN.md](./roadmap/WORLD_CLASS_PLAN.md) | Long-range architecture plan |
| [specs/](./specs/) | Locked feature specifications |
| [GOVERNANCE_QUICKSTART.md](./GOVERNANCE_QUICKSTART.md) | Governance workflow |
| [project-manifest-schema.md](./project-manifest-schema.md) | Manifest JSON schema |
| [adr/README.md](./adr/README.md) | Architecture Decision Records |
| [rfc/README.md](./rfc/README.md) | Proposed features |

## Compliance and security

| Document | Description |
|---|---|
| [../SECURITY.md](../SECURITY.md) | Security policy |
| [compliance/PRIVACY.md](./compliance/PRIVACY.md) | Privacy overview |
| [compliance/DATA_PROCESSING.md](./compliance/DATA_PROCESSING.md) | Subprocessors |
| [compliance/SUPPORT_MATRIX.md](./compliance/SUPPORT_MATRIX.md) | Browser and version support |
| [PROPRIETARY_NOTICE.md](./PROPRIETARY_NOTICE.md) | IP and licensing posture |

## Release and evidence

| Document | Description |
|---|---|
| [release/CLOUDFLARE_PRODUCTION_CERTIFICATION.md](./release/CLOUDFLARE_PRODUCTION_CERTIFICATION.md) | Cloudflare release certification; use the official domain above |
| [release/VERIFY_COMMANDS.md](./release/VERIFY_COMMANDS.md) | Verification command reference |
| [release/evidence/](./release/evidence/) | SHA-bound launch proof artifacts |
| [release/evidence/production-closeout-2026-07-16.md](./release/evidence/production-closeout-2026-07-16.md) | Current security closeout evidence |

## Maintenance

- Standards: [DOCUMENTATION_STANDARDS.md](./DOCUMENTATION_STANDARDS.md)
- Verify docs: `pnpm run docs:verify`
- Verify handoff: `pnpm run handoff:verify`
