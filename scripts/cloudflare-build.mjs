#!/usr/bin/env node

// Compatibility entrypoint for the existing Cloudflare Pages build command.
// Keep the established certification, regression, build and artifact gates.
if (process.env.VERCEL === '1') {
  console.error('[build] Cloudflare entrypoint cannot run in a Vercel build environment.');
  process.exit(1);
}

process.env.CF_PAGES = '1';
await import('./vercel-build.mjs');
