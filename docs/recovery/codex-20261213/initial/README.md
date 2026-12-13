# Unfinished source recovery — brysonandtiff-ops/vishvakarma-os

**Saved for review. Product integration and runtime acceptance remain open.**

This archive preserves 1 captured worktree change sets as 1 unique compressed patches. It does not apply them to this branch's active code. The original worktrees, staged indexes, artwork and saves remain unchanged.

Each patch matched its original capture hash and passed an isolated apply check against its recorded base. The independent review compared reconstructed changed-file hashes, checked paths and scanned conflict/credential patterns. Whole-tree reconstruction was limited in one old Dental capture by an unchanged missing screenshot; that limit is recorded where applicable. None of these checks establishes that an archived feature works.

The [manifest](manifest.json) records source paths, base commits, exact file hashes, deduplication and review limits. Two fully remote-covered SIRE change sets are represented only by their existing Git provenance. Two source-only fixtures with unresolved repository identity are held privately and are not assigned to this repository.

## Review and restoration

Use a separate worktree at the record's exact base commit. Verify the compressed and original SHA-256 values in the manifest. Decompress the selected patch and run `git apply --check` before applying it. Review the change, run the project's actual acceptance tests and reconcile it with current code before proposing integration. Do not apply every historical variant together.

The gzip envelope preserves original patch bytes, including binary content and whitespace, and avoids changing archived source to satisfy documentation formatting. Plaintext patch safety checks were completed before compression.

## Completion boundary

This commit saves recoverable source evidence. It does not certify a game, deploy a service, resolve the separate conflict worktree, or approve an old visual design. Publication readback and any deployment-related hold are recorded in the owner follow-up report.
