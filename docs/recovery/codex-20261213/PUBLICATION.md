# Recovery archive publication — 13 December 2026

This branch preserves one captured source version comprising 12 selected source
entries. The original archive commit is 433ae2f1601b978c0f2b812b26b2e15343976c4a.
Its provenance, original source base, raw patch hashes and reconstruction checks
remain in [the initial manifest](initial/manifest.json). The archived changes are
review material; they have not been applied to the current application.

## Git-only publication

The original archive was committed locally while the repository's automatic
Cloudflare Pages preview deployment was held. This documentation-only child
allows the complete archive history to be backed up remotely using Cloudflare's
documented, provider-specific deployment-omission prefix on the final commit.

- The existing archive commit and compressed patch bytes remain unchanged.
- Application code, artwork, workflows, hosting configuration and approval rules
  are unchanged.
- The final child is the first published tip of this recovery branch. No
  intermediate parent-only push, pull request, merge or deployment is requested.
- Canonical S.I.R.E. Git Stop commit, push and exact-range checks still apply.
- The original source worktree, staged index and captured source bytes are
  preserved.

Cloudflare documents this behaviour in its
[GitHub integration guide](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/#skipping-a-build-via-a-commit-message).
The absence of a Pages check after an omitted deployment is not a passing test.
The publication receipt must record the remote commit and the observed Pages
deployment state for that exact commit.

The local archive worktree does not have pnpm available for the repository's
documentation checks. Their unavailable result is retained; no application,
browser, device or release acceptance is claimed. This transaction follows the
22:03:56 Perth portfolio snapshot and is recorded separately from its fixed
branch and commit counts.
