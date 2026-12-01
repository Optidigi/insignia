/** Fixed official SDK process. Auth/cache maintenance stays outside the denied-network owner process. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createInterface } from 'node:readline';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { ReleaseAppendInput } from './append.mts';
import type { Reservation } from './collector.mts';
import { projectActiveModules, readFixedActive } from './management-active.mts';
import { SESSION_CLIENT_SHA256, VERIFIER_SDK } from './paths.mts';
import { releaseProfile } from './profiles.mts';
import { array, callable, number, object, required, text } from './validation.mts';
import { readAppVersionInventory } from './version-inventory.mts';

const pins = [
  ['package/dist/chunk-MJ3WNVMQ.js', '29df2593b46ba4b7162ef703dfdbea2175e2e55d6824df2ade708eff35432fea'],
  ['package/dist/chunk-NYHGIWKZ.js', 'a89873a128c3044b0870f2a82788a7e4d8f8642e9bb4bfcb0c0f0d4abc380d7a'],
  ['existing-session-qualification/client.mjs', SESSION_CLIENT_SHA256],
] as const;
export type RemoteApp = { id: string; organizationId: string; title: string };
export interface ManagementClient {
  activeAppVersionRawResult(key: string): Promise<unknown>;
  appVersions(remote: RemoteApp): Promise<unknown>;
}
export type ManagementObservation = {
  versions: ReleaseAppendInput['activeObservation']['versions'];
  totalResults: number;
  moduleObservation?: ReleaseAppendInput['moduleObservation'];
  observedAt?: string;
};
function selectedVersions(value: unknown, remote: RemoteApp, profile: ReturnType<typeof releaseProfile>) {
  const app = object(object(value).app),
    connection = object(app.appVersions);
  assert.equal(app.id, remote.id);
  const totalResults = number(object(connection.pageInfo).totalResults),
    versions = array(connection.nodes).map((value) => {
      const item = object(value);
      return { versionId: text(item.versionId), versionTag: text(item.versionTag), status: text(item.status) };
    });
  assert.equal(totalResults, profile.versionIds.length);
  assert.equal(versions.length, profile.versionIds.length);
  assert.deepEqual(
    new Set(versions.map((v) => v.versionId)),
    new Set(profile.versionIds.map((id) => `gid://shopify/Version/${id}`)),
  );
  for (const version of versions)
    assert.equal(
      version.status,
      version.versionId === `gid://shopify/Version/${profile.versionId}` ? 'active' : 'inactive',
    );
  assert.deepEqual(
    versions.filter((v) => v.status === 'active'),
    [{ versionId: `gid://shopify/Version/${profile.versionId}`, versionTag: profile.versionTag, status: 'active' }],
  );
  return { versions, totalResults };
}
export async function runManagementReads({
  client,
  reserve,
  send,
  waitClose,
  now = () => new Date().toISOString(),
  profileName,
}: {
  client: ManagementClient;
  reserve: Reservation;
  send(kind: 'OPEN' | 'CLOSE', value: ManagementObservation): Promise<unknown>;
  waitClose(): Promise<unknown>;
  now?: () => string;
  profileName?: string;
}) {
  const profile = releaseProfile(profileName);
  assert.equal((await reserve('FixedActiveAppRelease')).durable, true);
  let raw: unknown = await client.activeAppVersionRawResult(profile.app.appClientId);
  const observedAt = now();
  assert(Buffer.byteLength(JSON.stringify(raw)) <= 1048576);
  assert(!('errors' in object(raw)));
  const remote = (() => {
    const app = object(object(raw).app);
    assert.equal(app.id, `gid://shopify/App/${profile.app.appId}`);
    assert.equal(app.key, profile.app.appClientId);
    const organizationId = required(text(app.organizationId).split('/').at(-1));
    assert.match(organizationId, /^[1-9][0-9]*$/);
    return { id: text(app.id), organizationId, title: 'Insignia' };
  })();
  const version = object(object(object(object(raw).app).activeRelease).version);
  raw = undefined;
  assert.equal((await reserve('AppVersions')).durable, true);
  const opening = selectedVersions(await client.appVersions(remote), remote, profile);
  assert.equal(version.id, `gid://shopify/Version/${profile.versionId}`);
  assert.equal(object(version.metadata).versionTag, profile.versionTag);
  const modules = projectActiveModules(version.appModules);
  assert.deepEqual(
    [...modules].sort((a, b) => (a.handle < b.handle ? -1 : a.handle > b.handle ? 1 : 0)),
    profile.modules,
  );
  await send('OPEN', {
    ...opening,
    moduleObservation: {
      appId: profile.app.appId,
      appClientId: profile.app.appClientId,
      versionId: profile.versionId,
      versionTag: profile.versionTag,
      observedAt,
      modules,
    },
  });
  await waitClose();
  assert.equal((await reserve('AppVersions')).durable, true);
  const closing = selectedVersions(await client.appVersions(remote), remote, profile);
  await send('CLOSE', { ...closing, observedAt: now() });
}
export function managementClient(value: unknown): ManagementClient {
  return {
    activeAppVersionRawResult: async (key) => readFixedActive(value, key),
    appVersions: async (remote) => readAppVersionInventory(value, remote),
  };
}
/** The pinned official SDK with the existing CLI session under HOME (the verifier-auth directory).
 * SDK bytes are checked before import; no login, prompt or other credential source. */
export async function openPinnedManagementClient(): Promise<ManagementClient> {
  for (const [file, sha] of pins)
    assert.equal(
      createHash('sha256')
        .update(await readFile(`${VERIFIER_SDK}/${file}`))
        .digest('hex'),
      sha,
    );
  const sdk: unknown = await import(pathToFileURL(`${VERIFIER_SDK}/package/dist/chunk-MJ3WNVMQ.js`).href),
    auth: unknown = await import(pathToFileURL(`${VERIFIER_SDK}/package/dist/chunk-NYHGIWKZ.js`).href);
  const { existingClient }: typeof import('../../deployment/release-verifier/client.mts') = await import(
    pathToFileURL(`${VERIFIER_SDK}/existing-session-qualification/client.mjs`).href
  );
  const seeded = await existingClient({
    authenticate: async (options) => callable(object(auth).Q)(options),
    getClient: () => callable(object(sdk).z)(),
  });
  return managementClient(seeded);
}
async function main() {
  const emit = process.stdout.write.bind(process.stdout);
  process.stdout.write = () => true;
  process.stderr.write = () => true;
  for (const name of ['log', 'info', 'warn', 'error', 'debug', 'trace', 'dir'] as const) console[name] = () => {};
  const lines = createInterface({ input: process.stdin, terminal: false })[Symbol.asyncIterator]();
  const next = async (expected: string) => {
    const line = await lines.next();
    assert(!line.done && line.value === expected);
  };
  try {
    const profileName = process.argv[2];
    assert(process.argv.length <= 3);
    releaseProfile(profileName);
    await next('AUTHENTICATE');
    const client = await openPinnedManagementClient();
    emit('AUTHENTICATED_V2\n');
    await next('OPEN');
    await runManagementReads({
      client,
      profileName,
      reserve: async (operation) => {
        emit(`RESERVE ${operation}\n`);
        await next('DURABLE_ACK');
        return { durable: true };
      },
      send: async (kind, value) => {
        const line = JSON.stringify(value);
        assert(Buffer.byteLength(line) <= 1048576);
        emit(`${kind} ${line}\n`);
      },
      waitClose: () => next('CLOSE'),
    });
  } catch {
    emit('STOP\n');
    process.exitCode = 1;
  } finally {
    await lines.return?.();
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
