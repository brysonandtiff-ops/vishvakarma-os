// Entry point configured on the Cloudflare Pages project.
import { execFileSync } from 'node:child_process';

execFileSync(process.execPath, ['scripts/deployment/verify-cloudflare-config.mjs'], { stdio: 'inherit' });
execFileSync('pnpm', ['run', 'build'], { stdio: 'inherit' });
execFileSync(process.execPath, ['scripts/security/check-dist-security.mjs'], { stdio: 'inherit' });
