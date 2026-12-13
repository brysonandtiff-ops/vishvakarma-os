#!/usr/bin/env node
/**
 * Public, read-only check of the actual hosted Supabase Auth provider switches.
 * This is NOT a substitute for Management API hardening or live user sign-in.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export function readPublicAuthConfig(source) {
  const url = source.match(/export const PUBLIC_SUPABASE_URL = '([^']+)'/)?.[1];
  const apiKey = source.match(/export const PUBLIC_SUPABASE_ANON_KEY = '([^']+)'/)?.[1];
  if (!url || !apiKey || !url.startsWith('https://') || !apiKey.startsWith('sb_publishable_')) {
    throw new Error('Published Supabase URL or publishable key is unavailable');
  }
  return { url: url.replace(/\/$/, ''), apiKey };
}

export function evaluateHostedAuthSettings(settings) {
  const failures = [];
  if (settings?.external?.google !== true) {
    failures.push('Google sign-in is not enabled in hosted Supabase Auth');
  }
  if (settings?.external?.anonymous_users !== false) {
    failures.push('Anonymous Auth must remain disabled');
  }
  if (settings?.external?.phone !== false) {
    failures.push('Phone Auth must remain disabled (no paid SMS provider approved)');
  }
  return failures;
}

export async function verifyHostedAuth({ source, fetchImpl = fetch } = {}) {
  const config = readPublicAuthConfig(source ?? readFileSync('src/backend/backendConfig.ts', 'utf8'));
  const response = await fetchImpl(config.url + '/auth/v1/settings', {
    headers: { apikey: config.apiKey },
  });
  if (!response.ok) throw new Error('Public Auth settings probe returned HTTP ' + response.status);
  const settings = await response.json();
  const failures = evaluateHostedAuthSettings(settings);
  return {
    failures,
    providerState: {
      google: settings.external?.google === true,
      email: settings.external?.email === true,
      anonymous: settings.external?.anonymous_users === true,
      phone: settings.external?.phone === true,
    },
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  verifyHostedAuth()
    .then(({ failures, providerState }) => {
      console.log('[hosted-auth-public] Read-only provider state:', JSON.stringify(providerState));
      console.log('[hosted-auth-public] This check does NOT prove sign-in or password security.');
      if (failures.length) {
        for (const failure of failures) console.error('::error::' + failure);
        process.exitCode = 1;
      } else {
        console.log('[hosted-auth-public] Provider flags PASS (hosted hardening still separate)');
      }
    })
    .catch((error) => {
      console.error('::error::Public Auth provider probe failed:', error.message);
      process.exitCode = 1;
    });
}
