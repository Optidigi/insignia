import { describe, expect, it } from 'vitest';
import { parseReleaseVerificationRequest } from '../../src/release-verification.js';
import {
  assertRuntimeAppIdentity,
  resolveRuntimeReleaseProfile,
  runtimeReleaseAppForVersion,
  SHOPIFY_APPS,
} from '../../src/runtime-release-profile.js';

const profile = resolveRuntimeReleaseProfile('native-qa-guidance-81434785');
const request = (appClientId: string) => ({
  requestId: '11111111-1111-4111-8111-111111111111',
  expectedActiveAppVersionRef: profile.activeVersionRef,
  deadlineMs: 1_800_000_000_000,
  binding: {
    shopId: 'tenant-1',
    installationGeneration: '1',
    appClientId,
    authorizationGeneration: '22222222-2222-4222-8222-222222222222',
    authorizationEpoch: 0,
    externalInstallationId: 'gid://shopify/AppInstallation/1',
  },
});

describe('release profile app identity', () => {
  it('binds the production profile to the production app', () => {
    expect(profile.app).toEqual(SHOPIFY_APPS.production);
    expect(runtimeReleaseAppForVersion(profile.activeVersionRef)).toBe(SHOPIFY_APPS.production);
    expect(() => runtimeReleaseAppForVersion('1')).toThrow('Reviewed runtime release version required');
  });

  it('accepts a verification request only for the profile app', () => {
    expect(
      parseReleaseVerificationRequest(request(SHOPIFY_APPS.production.appClientId), profile.activeVersionRef),
    ).toBeTruthy();
    expect(() =>
      parseReleaseVerificationRequest(request(SHOPIFY_APPS.staging.appClientId), profile.activeVersionRef),
    ).toThrow();
  });

  it('refuses a deployment whose Shopify app is not the profile app', () => {
    assertRuntimeAppIdentity(profile, {
      SHOPIFY_CLIENT_ID: SHOPIFY_APPS.production.appClientId,
      INSIGNIA_SHOPIFY_APP_ID: SHOPIFY_APPS.production.appId,
    });
    for (const env of [
      { SHOPIFY_CLIENT_ID: SHOPIFY_APPS.staging.appClientId, INSIGNIA_SHOPIFY_APP_ID: SHOPIFY_APPS.staging.appId },
      { SHOPIFY_CLIENT_ID: SHOPIFY_APPS.production.appClientId, INSIGNIA_SHOPIFY_APP_ID: SHOPIFY_APPS.staging.appId },
      { SHOPIFY_CLIENT_ID: SHOPIFY_APPS.production.appClientId },
      {},
    ])
      expect(() => assertRuntimeAppIdentity(profile, env)).toThrow(
        'Release profile belongs to a different Shopify app',
      );
  });
});
