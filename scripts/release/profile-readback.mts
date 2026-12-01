/** Reads a released app version back from Shopify and turns it into the two files a new release
 * profile is built from: `<name>-release-binding.json` and `<name>-module-baseline.json`.
 *
 * Same SDK session, queries and module projection as the verifier's management reads, so a profile
 * made from this output matches what the verifier observes. It reads; it never creates, releases or
 * changes an app version. See deployment/release-verifier/README.md "Adding a release profile".
 *
 *   Inside the verifier image (verifier-auth session as HOME):
 *     node scripts/release/profile-readback.mts read <production|staging>   > readback.json
 *   In a checkout:
 *     node scripts/release/profile-readback.mts write readback.json <profile-name>
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { canonicalHash } from './append.mts';
import { projectActiveModules } from './management-active.mts';
import type { ManagementClient } from './management-worker.mts';
import { FUNCTION_BUILDS, SHOPIFY_APPS } from './profiles.mts';
import { array, object, required, text } from './validation.mts';

type App = { appId: string; appClientId: string };
type Module = ReturnType<typeof projectActiveModules>[number];
const FUNCTION_HANDLES = {
  transform: 'insignia-experimental-v2-transform',
  validation: 'insignia-experimental-v2-validation',
} as const;

const byHandle = (a: Module, b: Module) => (a.handle < b.handle ? -1 : a.handle > b.handle ? 1 : 0);
const versionNumber = (gid: string) => {
  const match = /^gid:\/\/shopify\/Version\/([1-9][0-9]*)$/.exec(gid);
  return required(match?.[1]);
};

/** Pure: the raw Active-version read and version inventory of `app` → profile files. */
export function releaseProfileFiles({
  app,
  active,
  inventory,
  observedAt,
}: {
  app: App;
  active: unknown;
  inventory: unknown;
  observedAt: string;
}) {
  const remote = object(object(active).app);
  assert.equal(remote.id, `gid://shopify/App/${app.appId}`, 'readback_app_mismatch');
  assert.equal(remote.key, app.appClientId, 'readback_app_mismatch');
  const version = object(object(remote.activeRelease).version);
  const versionId = versionNumber(text(version.id));
  const versionTag = text(object(version.metadata).versionTag);
  const modules = projectActiveModules(version.appModules).sort(byHandle);
  assert.equal(new Set(modules.map((m) => m.handle)).size, modules.length, 'readback_duplicate_module');

  const listed = object(object(object(inventory).app).appVersions);
  const rows = array(listed.nodes).map((value) => {
    const row = object(value);
    return { versionId: versionNumber(text(row.versionId)), status: text(row.status) };
  });
  assert.equal(rows.length, object(listed.pageInfo).totalResults, 'readback_inventory_incomplete');
  assert.deepEqual(
    rows.filter((row) => row.status === 'active').map((row) => row.versionId),
    [versionId],
    'readback_active_mismatch',
  );
  const versionIds = rows
    .map((row) => row.versionId)
    .sort((a, b) => (BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0));

  // Input queries are observable; Function wasm is not, so the matching build is a candidate only.
  const inputQuerySha256 = Object.fromEntries(
    (['transform', 'validation'] as const).map((kind) => {
      const module = modules.find((m) => m.handle === FUNCTION_HANDLES[kind]);
      if (!module) return [kind, null];
      assert.equal(object(module.config).app_key, app.appClientId, 'readback_function_app_mismatch');
      const target = object(required(array(object(module.config).targets)[0]));
      return [kind, createHash('sha256').update(text(target.input_query), 'utf8').digest('hex')];
    }),
  ) as Record<'transform' | 'validation', string | null>;
  const functionBuildCandidates = Object.entries(FUNCTION_BUILDS)
    .filter(
      ([, build]) =>
        build.transform.inputQuerySha256 === inputQuerySha256.transform &&
        build.validation.inputQuerySha256 === inputQuerySha256.validation,
    )
    .map(([name]) => name);

  return {
    binding: {
      versionTag,
      versionId,
      versionIds,
      moduleHash: canonicalHash(modules),
      observedAt,
      appId: app.appId,
      appClientId: app.appClientId,
    },
    modules,
    functions: { inputQuerySha256, functionBuildCandidates },
  };
}

/** Reads `app` through the verifier's management client. */
export async function readReleaseProfile(client: ManagementClient, app: App, now = () => new Date().toISOString()) {
  const active = await client.activeAppVersionRawResult(app.appClientId);
  const observedAt = now();
  const remote = object(object(active).app);
  const inventory = await client.appVersions({
    id: text(remote.id),
    organizationId: required(text(remote.organizationId).split('/').at(-1)),
    title: 'Insignia',
  });
  return releaseProfileFiles({ app, active, inventory, observedAt });
}

/** Writes the two committed profile files from a saved readback. */
export async function writeReleaseProfileFiles(readback: unknown, profileName: string, directory: URL) {
  assert.match(profileName, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'profile_name_required');
  const value = object(readback);
  const binding = object(value.binding);
  const modules = array(value.modules);
  assert.equal(canonicalHash(modules), binding.moduleHash, 'readback_module_hash_mismatch');
  const files = {
    binding: new URL(`${profileName}-release-binding.json`, directory),
    modules: new URL(`${profileName}-module-baseline.json`, directory),
  };
  await writeFile(files.binding, `${JSON.stringify(binding, null, 2)}\n`, { flag: 'wx' });
  await writeFile(files.modules, `${JSON.stringify(modules, null, 2)}\n`, { flag: 'wx' });
  return files;
}

async function main() {
  const [mode, ...rest] = process.argv.slice(2);
  if (mode === 'read') {
    const appName = rest[0];
    assert.ok(rest.length === 1 && (appName === 'production' || appName === 'staging'), 'app_name_required');
    const { openPinnedManagementClient } = await import('./management-worker.mts');
    const result = await readReleaseProfile(await openPinnedManagementClient(), SHOPIFY_APPS[appName]);
    process.stdout.write(`${JSON.stringify(result)}\n`);
  } else if (mode === 'write') {
    assert.equal(rest.length, 2, 'usage: write <readback.json> <profile-name>');
    const [file, name] = rest as [string, string];
    const files = await writeReleaseProfileFiles(
      JSON.parse(await readFile(file, 'utf8')),
      name,
      new URL('../../deployment/m5-runtime/', import.meta.url),
    );
    process.stdout.write(`${fileURLToPath(files.binding)}\n${fileURLToPath(files.modules)}\n`);
  } else {
    throw new Error('usage: profile-readback.mts read <production|staging> | write <readback.json> <profile-name>');
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
