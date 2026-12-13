import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readPublicAuthConfig, evaluateHostedAuthSettings, verifyHostedAuth } from './check-hosted-auth-public.mjs';

const source = "export const PUBLIC_SUPABASE_URL = 'https://example.supabase.co';\n" +
  "export const PUBLIC_SUPABASE_ANON_KEY = 'sb_publishable_testonly';";
const good = { external: { google: true, email: true, anonymous_users: false, phone: false } };

describe('read-only hosted Supabase Auth preflight', () => {
  it('reads only publishable browser credentials from the existing config', () => {
    assert.deepEqual(readPublicAuthConfig(source), {
      url: 'https://example.supabase.co',
      apiKey: 'sb_publishable_testonly',
    });
    assert.throws(() => readPublicAuthConfig(source.replace('sb_publishable_testonly','service_role_secret')));
  });

  it('rejects a hosted Google provider mismatch even if email is enabled', () => {
    assert.match(evaluateHostedAuthSettings({
      external: { ...good.external, google: false },
    }).join(' '), /Google sign-in/);
    assert.deepEqual(evaluateHostedAuthSettings(good), []);
  });

  it('rejects anonymous and phone provider regressions', () => {
    assert.equal(evaluateHostedAuthSettings({
      external: { ...good.external, anonymous_users: true, phone: true },
    }).length, 2);
  });

  it('probes the public endpoint without any management credential', async () => {
    let requestedUrl;
    const result = await verifyHostedAuth({
      source,
      fetchImpl: async (url, options) => {
        requestedUrl = url;
        assert.deepEqual(options.headers, { apikey: 'sb_publishable_testonly' });
        return { ok: true, json: async () => good };
      },
    });
    assert.equal(requestedUrl, 'https://example.supabase.co/auth/v1/settings');
    assert.deepEqual(result.failures, []);
    assert.equal(result.providerState.google, true);
  });

  it('fails closed on an unavailable hosted API', async () => {
    await assert.rejects(verifyHostedAuth({
      source,
      fetchImpl: async () => ({ ok: false, status: 503 }),
    }), /HTTP 503/);
  });
});
