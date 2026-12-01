import assert from 'node:assert/strict';
import test from 'node:test';
import { SHOPIFY_APPS } from '@insignia/shopify';
import {
  provisionSigningKey,
  qualifySigningRuntimeIdentity,
  signingApp,
} from '../../src/server/admin/signing-provision.ts';
import { fixture } from './support/signing-owner-fixture.mts';

const STAGING = 'staging-insignia-staging-3';
const identity = (app: (typeof SHOPIFY_APPS)[keyof typeof SHOPIFY_APPS]) => ({
  appClientId: app.appClientId,
  appId: app.appId,
  appOrigin: app.appOrigin,
});

test('signing takes the app identity from the selected release profile', () => {
  assert.equal(signingApp(), SHOPIFY_APPS.production);
  assert.equal(signingApp('native-qa-guidance-81434785'), SHOPIFY_APPS.production);
  assert.equal(signingApp(STAGING), SHOPIFY_APPS.staging);
  qualifySigningRuntimeIdentity(identity(SHOPIFY_APPS.production));
  qualifySigningRuntimeIdentity(identity(SHOPIFY_APPS.staging), STAGING);
  // A server must run as the profile's own app, at that app's own origin.
  assert.throws(() => qualifySigningRuntimeIdentity(identity(SHOPIFY_APPS.production), STAGING));
  assert.throws(() => qualifySigningRuntimeIdentity(identity(SHOPIFY_APPS.staging)));
  assert.throws(() =>
    qualifySigningRuntimeIdentity(
      { ...identity(SHOPIFY_APPS.staging), appOrigin: SHOPIFY_APPS.production.appOrigin },
      STAGING,
    ),
  );
});

test('first-key provisioning reads the release record of the profile app', async () => {
  for (const [profile, app] of [
    [undefined, SHOPIFY_APPS.production],
    [STAGING, SHOPIFY_APPS.staging],
  ] as const) {
    const f = await fixture();
    try {
      const reads: Parameters<typeof f.ports.core.trustedReleaseRecords.read>[0][] = [];
      f.setReleaseReader(async (request) => {
        reads.push(request);
        return null;
      });
      const result = await provisionSigningKey(f.plan, 'synthetic-token', {
        ...f.ports,
        runtimeIdentity: identity(app),
        ...(profile ? { releaseProfile: profile } : {}),
      });
      // No record: the run stops before any key is created.
      assert.notEqual(result.classification, 'SIGNING_KEY_CONFIG_PROVISIONED');
      assert.equal(f.rows.length, 0);
      assert.ok(reads.length > 0);
      for (const read of reads) assert.equal(read.scope.appClientId, app.appClientId);
    } finally {
      await f.close();
    }
  }
});
