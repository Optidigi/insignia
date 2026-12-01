import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import modules from '../../deployment/m5-runtime/native-qa-guidance-81434785-module-baseline.json' with {
  type: 'json',
};
import binding from '../../deployment/m5-runtime/native-qa-guidance-81434785-release-binding.json' with {
  type: 'json',
};
import type { ManagementClient } from './management-worker.mts';
import { readReleaseProfile, releaseProfileFiles, writeReleaseProfileFiles } from './profile-readback.mts';
import { releaseProfile, SHOPIFY_APPS } from './profiles.mts';

/** The provider's raw Active-version read that projects to `baseline`, as Shopify returns it for `app`. */
function rawActive(
  app: { appId: string; appClientId: string },
  baseline: typeof modules,
  versionId: string,
  tag: string,
) {
  return {
    app: {
      id: `gid://shopify/App/${app.appId}`,
      key: app.appClientId,
      organizationId: 'gid://shopify/Organization/4697030',
      activeRelease: {
        version: {
          id: `gid://shopify/Version/${versionId}`,
          metadata: { versionTag: tag },
          // Provider order is not handle order.
          appModules: [...baseline].reverse().map((m) => {
            const { options: _options, ...specification } = m.specification;
            return {
              uuid: m.registrationUuid,
              userIdentifier: m.registrationId === '' ? m.registrationUuid : m.registrationId,
              handle: m.handle,
              config: m.config,
              target: m.target === '' ? null : m.target,
              specification,
            };
          }),
        },
      },
    },
  };
}
function rawInventory(app: { appId: string }, ids: readonly string[], activeId: string) {
  return {
    app: {
      id: `gid://shopify/App/${app.appId}`,
      appVersions: {
        nodes: [...ids].reverse().map((id) => ({
          versionId: `gid://shopify/Version/${id}`,
          versionTag: id === activeId ? 'active-tag' : `tag-${id}`,
          status: id === activeId ? 'active' : 'inactive',
        })),
        pageInfo: { totalResults: ids.length },
      },
    },
  };
}
const observedAt = '2026-12-01T12:00:00.000Z';

test('a production readback reproduces the reviewed profile files exactly', () => {
  const app = SHOPIFY_APPS.production;
  const result = releaseProfileFiles({
    app,
    active: rawActive(app, modules, binding.versionId, binding.versionTag),
    inventory: rawInventory(app, binding.versionIds, binding.versionId),
    observedAt,
  });
  assert.deepEqual(result.modules, modules);
  assert.deepEqual(result.binding, {
    versionTag: binding.versionTag,
    versionId: binding.versionId,
    versionIds: binding.versionIds,
    moduleHash: binding.moduleHash,
    observedAt,
    appId: app.appId,
    appClientId: app.appClientId,
  });
  assert.equal(result.binding.moduleHash, releaseProfile('native-qa-guidance-81434785').moduleHash);
  // Same input queries, different wasm: the readback narrows the build, the release record names it.
  assert.deepEqual(result.functions.functionBuildCandidates, ['cartLineV3Functions', 'dependencyRefreshFunctions']);
});

test('a staging readback is bound to the staging app and refuses another app', () => {
  const staging = SHOPIFY_APPS.staging;
  const stagingModules = JSON.parse(
    JSON.stringify(modules).replaceAll(SHOPIFY_APPS.production.appClientId, staging.appClientId),
  ) as typeof modules;
  const active = rawActive(staging, stagingModules, '1300000000001', 'staging-candidate');
  const inventory = rawInventory(staging, ['1300000000000', '1300000000001'], '1300000000001');
  const result = releaseProfileFiles({ app: staging, active, inventory, observedAt });
  assert.equal(result.binding.appId, staging.appId);
  assert.equal(result.binding.appClientId, staging.appClientId);
  assert.deepEqual(result.binding.versionIds, ['1300000000000', '1300000000001']);
  assert.equal(result.binding.versionTag, 'staging-candidate');
  assert.throws(
    () => releaseProfileFiles({ app: SHOPIFY_APPS.production, active, inventory, observedAt }),
    /readback_app_mismatch/,
  );
  // A Function module registered under another app is not this app's release.
  const foreign = rawActive(staging, modules, '1300000000001', 'staging-candidate');
  assert.throws(
    () => releaseProfileFiles({ app: staging, active: foreign, inventory, observedAt }),
    /readback_function_app_mismatch/,
  );
});

test('an incomplete inventory or a different Active version is refused', () => {
  const app = SHOPIFY_APPS.production;
  const active = rawActive(app, modules, binding.versionId, binding.versionTag);
  const truncated = rawInventory(app, binding.versionIds, binding.versionId);
  truncated.app.appVersions.pageInfo.totalResults += 1;
  assert.throws(
    () => releaseProfileFiles({ app, active, inventory: truncated, observedAt }),
    /readback_inventory_incomplete/,
  );
  const moved = rawInventory(app, binding.versionIds, required(binding.versionIds[0]));
  assert.throws(() => releaseProfileFiles({ app, active, inventory: moved, observedAt }), /readback_active_mismatch/);
});

test('the read uses the management client for the named app only and writes both files once', async () => {
  const app = SHOPIFY_APPS.production;
  const calls: unknown[] = [];
  const client: ManagementClient = {
    async activeAppVersionRawResult(key) {
      calls.push(key);
      return rawActive(app, modules, binding.versionId, binding.versionTag);
    },
    async appVersions(remote) {
      calls.push(remote);
      return rawInventory(app, binding.versionIds, binding.versionId);
    },
  };
  const result = await readReleaseProfile(client, app, () => observedAt);
  assert.deepEqual(calls, [
    app.appClientId,
    { id: `gid://shopify/App/${app.appId}`, organizationId: '4697030', title: 'Insignia' },
  ]);
  const directory = await mkdtemp(join(tmpdir(), 'profile-readback-'));
  try {
    const url = pathToFileURL(`${directory}/`);
    await writeReleaseProfileFiles(JSON.parse(JSON.stringify(result)), 'staging-example', url);
    assert.deepEqual(
      JSON.parse(await readFile(join(directory, 'staging-example-module-baseline.json'), 'utf8')),
      modules,
    );
    assert.equal(
      JSON.parse(await readFile(join(directory, 'staging-example-release-binding.json'), 'utf8')).moduleHash,
      binding.moduleHash,
    );
    // Never overwrites a committed profile file; never accepts edited modules.
    await assert.rejects(writeReleaseProfileFiles(result, 'staging-example', url), /EEXIST/);
    const edited = { ...result, modules: result.modules.slice(1) };
    await assert.rejects(writeReleaseProfileFiles(edited, 'staging-edited', url), /readback_module_hash_mismatch/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

function required<T>(value: T | undefined): T {
  assert.ok(value !== undefined);
  return value;
}
