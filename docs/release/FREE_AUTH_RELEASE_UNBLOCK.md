# VISHVAKARMA.OS — zero-new-spend Auth release unblock

Last verified: 2026-12-13. This is a **blocked** release runbook, not approval to merge.

## Verified findings

- The existing hosted Supabase project `jyocvwipthswfcmvqgqe` is active.
- The GitHub repository currently has **no Actions secrets** configured.
- The hosted database contains **two users, one with a password credential**. That account has a confirmed email but **no linked Google identity**. Counts only were inspected; no personal identifiers are copied here.
- Supabase's hosted **Leaked Password Protection (HIBP)** feature is **Pro plan and above**, not a free-plan feature. A free personal access token does not make a paid feature available.
- The canonical `supabase/config.toml` declares Google SSO, TOTP, and disabled local email signup. An application-only sign-in policy does **not** prove that the hosted password grant is disabled.
- The PR's remote Auth hardening gate must remain **FAIL/BLOCKED** until the intended controls are actually applied and independently verified.

## Route A: Existing Pro entitlement — no new spend

1. Confirm **this project's** Supabase plan supports leaked-password protection. Do not assume an organization-level subscription covers this project.
2. In Supabase account settings, create a **project-scoped** personal access token for `jyocvwipthswfcmvqgqe` with only the permissions needed by `supabase link`, `supabase config push`, and the Auth Configuration Management API read/write operation. The token itself is free; the HIBP feature may not be.
3. Save the token as the GitHub Actions secret `SUPABASE_ACCESS_TOKEN` in `brysonandtiff-ops/vishvakarma-os`. Do not commit it, put it in chat, or expose it in build logs.
4. Re-run Production Certification against the **exact PR SHA**. Require a real successful Auth config readback, full browser suite, and all strict release checks before merging.

GitHub CLI, from an authenticated authorised terminal, accepts a securely supplied value:
```sh
gh secret set SUPABASE_ACCESS_TOKEN -R brysonandtiff-ops/vishvakarma-os
```
Do not pipe a literal token into a visible command or paste it into terminal history.

## Route B: Project without Pro — free passwordless migration

**Do not** remove the existing account's password credential or disable its email provider until that account's owner successfully verifies a replacement sign-in method. The database currently shows a password-bearing account without a Google identity.

1. Verify with the account owner that Google sign-in works and is linked to the **same** existing account, or establish an authorised passwordless email recovery path. Preserve the account ID, role, projects, memberships and access.
2. After verified account continuity, plan and test the supported hosted-provider changes to remove *server-side* password entry; disabling a password button in React is insufficient. Verify the direct Auth password endpoint rejects sign-ins. If Supabase cannot disable password grant independently without breaking required email sign-in, retain the release block or choose a reviewed alternative provider.
3. Run account-level recovery/rejoin tests, MFA enrolment/recovery, and verify no password-credential accounts remain before claiming password-only controls unnecessary.
4. Replace the paid HIBP requirement only via an explicitly reviewed, **equivalent server-enforced** release policy and a verified hosted configuration check. Never skip or silently green the security job.

A `Before User Created` Auth Hook cannot retroactively protect the existing password credential. The Supabase `Password Verification Attempt` hook is Teams/Enterprise only. Browser-only checks and untrusted anonymous requests are not replacements for hosted Auth enforcement.

## Non-negotiable merge gates

- Exact PR head SHA verified; required reviews preserved.
- No regression in login, existing-user migration, MFA, RLS and account recovery.
- Full CI/browser, accessibility, performance and release evidence checks PASS.
- Missing token, unsupported paid capability, unverified hosted configuration, or unfinished legacy-account migration remain **BLOCKED**.
- No new paid plan, paid SMS provider, duplicate authentication backend, or secret disclosure without separate owner approval.

## References

- https://supabase.com/docs/guides/auth/password-security
- https://supabase.com/docs/guides/platform/personal-access-tokens
- https://supabase.com/docs/guides/auth/auth-hooks
- https://github.com/brysonandtiff-ops/vishvakarma-os/actions/workflows/production-certification.yml
