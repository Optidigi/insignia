// Explicitly synthetic collector fixtures; no native provider operation.
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { ReleaseAppendInput } from './append.mts';
import { qualifyReleaseAppendInput } from './append.mts';
import type { CollectorBinding } from './collector.mts';
import { recordPhaseName } from './collector.mts';
import { object, text } from './validation.mts';

export interface FixtureOverrides {
  root?: string;
  recordId?: string;
  time?: number;
  binding?: Partial<CollectorBinding>;
  functionIds?: { transform?: string; validation?: string };
  inputQueries?: { transform?: string; validation?: string };
}
export async function fixture(overrides: FixtureOverrides = {}) {
  const root = overrides.root ?? (await mkdtemp(join(tmpdir(), 'trusted-release-collector-')));
  const config = {
    directory: join(root, recordPhaseName(overrides.recordId ?? '11111111-1111-4111-8111-111111111111')),
    recordId: overrides.recordId ?? '11111111-1111-4111-8111-111111111111',
    operator: { user: 'insignia_release_append', password: 'a'.repeat(64) },
  };
  const time = overrides.time ?? Date.parse('2026-10-11T12:00:00.000Z');
  const binding = {
    shop: 'insignia-rewrite-dev.myshopify.com',
    tenantShopId: 'synthetic-tenant',
    installationGeneration: '1',
    shopId: 'gid://shopify/Shop/123',
    externalInstallationId: 'gid://shopify/AppInstallation/321',
    authorizationGeneration: '22222222-2222-4222-8222-222222222222',
    authorizationEpoch: 0,
    ...overrides.binding,
  };
  const functions: {
    transform: string;
    validation: string;
    runtimeIdentity: string;
    readiness: string;
    observation: ReleaseAppendInput['readiness']['functions']['observation'];
  } = {
    transform: 'present',
    validation: 'present',
    runtimeIdentity: 'unverifiable',
    readiness: 'unknown',
    observation: {
      shopId: binding.tenantShopId,
      installationGeneration: '1',
      appClientId: '1443cf6d03d39edae7c101a943c5c684',
      observedAt: new Date(time).toISOString(),
      transform: {
        functionId: overrides.functionIds?.transform ?? 'synthetic-transform',
        handle: 'insignia-experimental-v2-transform',
        apiType: 'cart_transform',
        apiVersion: '2026-07',
        inputQuerySha256:
          overrides.inputQueries?.transform ?? '8d93a08697dd56e4aa3f857c3509e4d828a5f4195cb2e8cd878749c3e5729053',
      },
      validation: {
        functionId: overrides.functionIds?.validation ?? 'synthetic-validation',
        handle: 'insignia-experimental-v2-validation',
        apiType: 'cart_checkout_validation',
        apiVersion: '2026-07',
        inputQuerySha256:
          overrides.inputQueries?.validation ?? 'a0cd5d7262514c134efc8e9ce964b25b877ce56fc10d0cba6bdd1af82f2dc8c5',
      },
    },
  };
  let appends = 0,
    acquisitions = 0;
  const ports = {
    now: () => time,
    readTenant: async () => ({ ...binding }),
    acquireToken: async () => {
      acquisitions++;
      return 'SYNTHETIC_ACCESS_TOKEN';
    },
    readInstallation: async () => ({
      shop: binding.shop,
      shopId: binding.shopId,
      installationId: binding.externalInstallationId,
      appId: '429028933633',
      appClientId: '1443cf6d03d39edae7c101a943c5c684',
      grants: [
        'write_products',
        'read_products',
        'read_publications',
        'read_product_listings',
        'read_cart_transforms',
        'read_validations',
        'write_cart_transforms',
        'write_validations',
      ],
    }),
    readFunctions: async (_token: string, _binding: CollectorBinding): Promise<unknown> => structuredClone(functions),
    async append(input: unknown) {
      appends++;
      qualifyReleaseAppendInput(input, time);
      return {
        classification: 'TRUSTED_RELEASE_APPEND_ACK_RUNTIME_QUALIFIED',
        recordId: text(object(input).recordId),
        writeAttempted: true,
        writeAcknowledged: true,
      };
    },
  };
  return {
    root,
    config,
    ports,
    binding,
    functions,
    get appends() {
      return appends;
    },
    get acquisitions() {
      return acquisitions;
    },
    close: () => rm(root, { recursive: true, force: true }),
  };
}
