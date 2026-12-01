import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  chmod,
  copyFile,
  cp,
  lstat,
  mkdir,
  readdir,
  readFile,
  readlink,
  realpath,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERIFIER_NODE_VERSION } from '../../deployment/release-verifier/artifact.mts';
import { SOURCE_PATHS } from '../release/launch.mts';
import { SESSION_CLIENT_SHA256 } from '../release/paths.mts';
import { prepareVerifierSdk } from './prepare-verifier-sdk.mts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const hash = (bytes: string | Uint8Array) => createHash('sha256').update(bytes).digest('hex');
export async function packageVerifier({
  workerPackage,
  sdkArchive,
  destination,
  sourceHead,
  sourceTree,
}: {
  workerPackage: string;
  sdkArchive: string;
  destination: string;
  sourceHead: string;
  sourceTree: string;
}) {
  assert.equal(process.version, VERIFIER_NODE_VERSION);
  assert.equal(process.platform, 'linux');
  assert.equal(process.arch, 'x64');
  assert.match(sourceHead, /^[a-f0-9]{40}$/);
  assert.match(sourceTree, /^[a-f0-9]{40}$/);
  const output = resolve(destination),
    worker = await realpath(workerPackage);
  assert.ok(output !== worker && !output.startsWith(`${worker}/`));
  await mkdir(output, { mode: 0o700 });
  await mkdir(join(output, 'worker'), { mode: 0o700 });
  for (const name of ['dist', 'node_modules', 'package.json'])
    await cp(join(worker, name), join(output, 'worker', name), {
      recursive: true,
      dereference: false,
      verbatimSymlinks: true,
      force: false,
      errorOnExist: true,
    });
  await symlink('worker/node_modules', join(output, 'node_modules'));
  const sources = new Set([
    ...SOURCE_PATHS,
    'package.json',
    'deployment/release-verifier/artifact.mts',
    'deployment/release-verifier/bootstrap.mts',
    'scripts/release/paths.mts',
    'scripts/release/private-pipe.mts',
    'deployment/release-verifier/client.mts',
  ]);
  for (const directory of ['deployment/m8-journey', 'deployment/m5-runtime'])
    for (const name of await readdir(join(root, directory)))
      if (name.endsWith('.json')) sources.add(`${directory}/${name}`);
  for (const path of sources) {
    await mkdir(dirname(join(output, path)), { recursive: true, mode: 0o700 });
    await copyFile(join(root, path), join(output, path));
  }
  await mkdir(join(output, 'bin'), { mode: 0o700 });
  await copyFile(process.execPath, join(output, 'bin/node'));
  await chmod(join(output, 'bin/node'), 0o500);
  await copyFile(resolve(dirname(process.execPath), '../LICENSE'), join(output, 'NODE-LICENSE'));
  await prepareVerifierSdk(resolve(sdkArchive), join(output, 'sdk'));
  await mkdir(join(output, 'sdk/existing-session-qualification'), { mode: 0o700 });
  const client = Buffer.from(
    stripTypeScriptTypes(await readFile(join(root, 'deployment/release-verifier/client.mts'), 'utf8'), {
      mode: 'strip',
    }),
  );
  assert.equal(hash(client), SESSION_CLIENT_SHA256);
  await writeFile(join(output, 'sdk/existing-session-qualification/client.mjs'), client, { mode: 0o400, flag: 'wx' });
  const files: Record<string, { kind: 'link'; target: string } | { kind: 'file'; mode: number; sha256: string }> = {};
  async function inventory(directory: string) {
    await chmod(directory, 0o700);
    for (const name of (await readdir(directory)).sort()) {
      assert.ok(
        !name.startsWith('.env') && !/^(?:auth|session|context|credentials)\.json$/.test(name),
        'private_file_in_code_artifact',
      );
      const path = join(directory, name),
        info = await lstat(path),
        key = relative(output, path);
      if (info.isDirectory()) await inventory(path);
      else if (info.isSymbolicLink()) {
        assert.ok(
          (await realpath(path)).startsWith(`${output}/`) && !(await readlink(path)).startsWith('/'),
          'runtime_symlink_escaped',
        );
        files[key] = { kind: 'link', target: await readlink(path) };
      } else {
        assert.ok(info.isFile());
        const mode = info.mode & 0o111 ? 0o500 : 0o400;
        await chmod(path, mode);
        files[key] = { kind: 'file', mode, sha256: hash(await readFile(path)) };
      }
    }
  }
  await inventory(output);
  const manifest = {
    version: 'insignia-release-verifier-artifact-v1',
    sourceHead,
    sourceTree,
    nodeVersion: process.version,
    files,
  };
  const raw = `${JSON.stringify(manifest, null, 2)}\n`,
    manifestSha256 = hash(raw);
  await writeFile(join(output, 'manifest.json'), raw, { mode: 0o600, flag: 'wx' });
  await writeFile(
    join(output, 'identity.json'),
    JSON.stringify({ version: 'insignia-release-verifier-identity-v1', manifestSha256 }),
    { mode: 0o600, flag: 'wx' },
  );
  const receipt = {
    classification: 'IMMUTABLE_VERIFIER_CODE_PACKAGED_NOT_NATIVE_QUALIFIED',
    sourceHead,
    sourceTree,
    manifestSha256,
    sdkArchiveSha256: '0b1c01d1ebf1f1265826a4ffa78ea94bc4c2eb8a36beb9b2f5fb305ef30231ff',
    providerCalls: 0,
    nativeEffects: false,
  };
  await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt), { mode: 0o600, flag: 'wx' });
  return receipt;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv.length, 5);
  const git = (ref: string) => execFileSync('git', ['rev-parse', ref], { cwd: root, encoding: 'utf8' }).trim();
  assert.ok(process.argv[2] && process.argv[3] && process.argv[4]);
  console.log(
    JSON.stringify(
      await packageVerifier({
        workerPackage: process.argv[2],
        sdkArchive: process.argv[3],
        destination: process.argv[4],
        sourceHead: git('HEAD'),
        sourceTree: git('HEAD^{tree}'),
      }),
    ),
  );
}
