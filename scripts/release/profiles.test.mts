import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { TestFn } from 'node:test';
import test from 'node:test';
import { createReleaseVerificationClient } from '../../apps/web/src/server/admin/release-verification.ts';
import a11yQuantityModules from '../../deployment/m5-runtime/native-a11y-quantity-module-baseline.json' with {
  type: 'json',
};
import a11yQuantityBinding from '../../deployment/m5-runtime/native-a11y-quantity-release-binding.json' with {
  type: 'json',
};
import allOrdersModules from '../../deployment/m5-runtime/native-allorders-module-baseline.json' with { type: 'json' };
import allOrdersBinding from '../../deployment/m5-runtime/native-allorders-release-binding.json' with { type: 'json' };
import batchModules from '../../deployment/m5-runtime/native-batch-module-baseline.json' with { type: 'json' };
import batchBinding from '../../deployment/m5-runtime/native-batch-release-binding.json' with { type: 'json' };
import behaviorModules from '../../deployment/m5-runtime/native-behavior-module-baseline.json' with { type: 'json' };
import behaviorBinding from '../../deployment/m5-runtime/native-behavior-release-binding.json' with { type: 'json' };
import buyerFixesModules from '../../deployment/m5-runtime/native-buyer-fixes-module-baseline.json' with {
  type: 'json',
};
import buyerFixesBinding from '../../deployment/m5-runtime/native-buyer-fixes-release-binding.json' with {
  type: 'json',
};
import canonicalHostModules from '../../deployment/m5-runtime/native-canonical-host-module-baseline.json' with {
  type: 'json',
};
import canonicalHostBinding from '../../deployment/m5-runtime/native-canonical-host-release-binding.json' with {
  type: 'json',
};
import canonicalModules from '../../deployment/m5-runtime/native-canonical-module-baseline.json' with { type: 'json' };
import canonicalBinding from '../../deployment/m5-runtime/native-canonical-release-binding.json' with { type: 'json' };
import cartLineV3Modules from '../../deployment/m5-runtime/native-cart-line-v3-module-baseline.json' with {
  type: 'json',
};
import cartLineV3Binding from '../../deployment/m5-runtime/native-cart-line-v3-release-binding.json' with {
  type: 'json',
};
import cartModules from '../../deployment/m5-runtime/native-cart-module-baseline.json' with { type: 'json' };
import cartBinding from '../../deployment/m5-runtime/native-cart-release-binding.json' with { type: 'json' };
import cartRepairModules from '../../deployment/m5-runtime/native-cart-repair-module-baseline.json' with {
  type: 'json',
};
import cartRepairBinding from '../../deployment/m5-runtime/native-cart-repair-release-binding.json' with {
  type: 'json',
};
import cartFixModules from '../../deployment/m5-runtime/native-cartfix-module-baseline.json' with { type: 'json' };
import cartFixBinding from '../../deployment/m5-runtime/native-cartfix-release-binding.json' with { type: 'json' };
import designerModules from '../../deployment/m5-runtime/native-designer-module-baseline.json' with { type: 'json' };
import designerBinding from '../../deployment/m5-runtime/native-designer-release-binding.json' with { type: 'json' };
import fixedModules from '../../deployment/m5-runtime/native-fixed-module-baseline.json' with { type: 'json' };
import fixedBinding from '../../deployment/m5-runtime/native-fixed-release-binding.json' with { type: 'json' };
import functionsRenewModules from '../../deployment/m5-runtime/native-functions-renew-module-baseline.json' with {
  type: 'json',
};
import functionsRenewBinding from '../../deployment/m5-runtime/native-functions-renew-release-binding.json' with {
  type: 'json',
};
import loadingModules from '../../deployment/m5-runtime/native-loading-module-baseline.json' with { type: 'json' };
import loadingBinding from '../../deployment/m5-runtime/native-loading-release-binding.json' with { type: 'json' };
import marketDialogModules from '../../deployment/m5-runtime/native-market-dialog-module-baseline.json' with {
  type: 'json',
};
import marketDialogBinding from '../../deployment/m5-runtime/native-market-dialog-release-binding.json' with {
  type: 'json',
};
import merchantBatchModules from '../../deployment/m5-runtime/native-merchant-batch-module-baseline.json' with {
  type: 'json',
};
import merchantBatchBinding from '../../deployment/m5-runtime/native-merchant-batch-release-binding.json' with {
  type: 'json',
};
import namesModules from '../../deployment/m5-runtime/native-names-module-baseline.json' with { type: 'json' };
import namesBinding from '../../deployment/m5-runtime/native-names-release-binding.json' with { type: 'json' };
import networkAccessModules from '../../deployment/m5-runtime/native-network-access-module-baseline.json' with {
  type: 'json',
};
import networkAccessBinding from '../../deployment/m5-runtime/native-network-access-release-binding.json' with {
  type: 'json',
};
import noAllOrdersModules from '../../deployment/m5-runtime/native-noallorders-module-baseline.json' with {
  type: 'json',
};
import noAllOrdersBinding from '../../deployment/m5-runtime/native-noallorders-release-binding.json' with {
  type: 'json',
};
import parityModules from '../../deployment/m5-runtime/native-parity-module-baseline.json' with { type: 'json' };
import parityBinding from '../../deployment/m5-runtime/native-parity-release-binding.json' with { type: 'json' };
import performanceModules from '../../deployment/m5-runtime/native-performance-module-baseline.json' with {
  type: 'json',
};
import performanceBinding from '../../deployment/m5-runtime/native-performance-release-binding.json' with {
  type: 'json',
};
import recoveryModules from '../../deployment/m5-runtime/native-recovery-module-baseline.json' with { type: 'json' };
import recoveryBinding from '../../deployment/m5-runtime/native-recovery-release-binding.json' with { type: 'json' };
import reinstallModules from '../../deployment/m5-runtime/native-reinstall-module-baseline.json' with { type: 'json' };
import reinstallBinding from '../../deployment/m5-runtime/native-reinstall-release-binding.json' with { type: 'json' };
import repairMessagesModules from '../../deployment/m5-runtime/native-repair-messages-module-baseline.json' with {
  type: 'json',
};
import repairMessagesBinding from '../../deployment/m5-runtime/native-repair-messages-release-binding.json' with {
  type: 'json',
};
import reviewCartModules from '../../deployment/m5-runtime/native-review-cart-module-baseline.json' with {
  type: 'json',
};
import reviewCartBinding from '../../deployment/m5-runtime/native-review-cart-release-binding.json' with {
  type: 'json',
};
import reviewMarketModules from '../../deployment/m5-runtime/native-review-market-module-baseline.json' with {
  type: 'json',
};
import reviewMarketBinding from '../../deployment/m5-runtime/native-review-market-release-binding.json' with {
  type: 'json',
};
import reviewNavModules from '../../deployment/m5-runtime/native-review-nav-module-baseline.json' with { type: 'json' };
import reviewNavBinding from '../../deployment/m5-runtime/native-review-nav-release-binding.json' with { type: 'json' };
import scope60Modules from '../../deployment/m5-runtime/native-scope60-module-baseline.json' with { type: 'json' };
import scope60Binding from '../../deployment/m5-runtime/native-scope60-release-binding.json' with { type: 'json' };
import scopesModules from '../../deployment/m5-runtime/native-scopes-module-baseline.json' with { type: 'json' };
import scopesBinding from '../../deployment/m5-runtime/native-scopes-release-binding.json' with { type: 'json' };
import selectedOnlyModules from '../../deployment/m5-runtime/native-selected-fixed-module-baseline.json' with {
  type: 'json',
};
import selectedOnlyBinding from '../../deployment/m5-runtime/native-selected-fixed-release-binding.json' with {
  type: 'json',
};
import sessionDraftsModules from '../../deployment/m5-runtime/native-session-drafts-module-baseline.json' with {
  type: 'json',
};
import sessionDraftsBinding from '../../deployment/m5-runtime/native-session-drafts-release-binding.json' with {
  type: 'json',
};
import speedModules from '../../deployment/m5-runtime/native-speed-module-baseline.json' with { type: 'json' };
import speedBinding from '../../deployment/m5-runtime/native-speed-release-binding.json' with { type: 'json' };
import startupModules from '../../deployment/m5-runtime/native-startup-module-baseline.json' with { type: 'json' };
import startupBinding from '../../deployment/m5-runtime/native-startup-release-binding.json' with { type: 'json' };
import nativeThemeModules from '../../deployment/m5-runtime/native-theme-module-baseline.json' with { type: 'json' };
import uiFixModules from '../../deployment/m5-runtime/native-uifix-module-baseline.json' with { type: 'json' };
import uiFixBinding from '../../deployment/m5-runtime/native-uifix-release-binding.json' with { type: 'json' };
import refreshModules from '../../deployment/m5-runtime/selected-refresh-module-baseline.json' with { type: 'json' };
import selectedModules from '../../deployment/m5-runtime/selected-ui-module-baseline.json' with { type: 'json' };
import proxyModules from '../../deployment/m8-journey/app-proxy-module-baseline.json' with { type: 'json' };
import cookieThemeModules from '../../deployment/m8-journey/cookie-theme-module-baseline.json' with { type: 'json' };
import leanMarketsModules from '../../deployment/m8-journey/lean-markets-module-baseline.json' with { type: 'json' };
import privacyModules from '../../deployment/m8-journey/lean-privacy-module-baseline.json' with { type: 'json' };
import previewThemeModules from '../../deployment/m8-journey/preview-theme-module-baseline.json' with { type: 'json' };
import historicalM8Modules from '../../deployment/m8-journey/release-module-baseline.json' with { type: 'json' };
import themeModules from '../../deployment/m8-journey/theme-module-baseline.json' with { type: 'json' };
import {
  SHOPIFY_APPS as RUNTIME_SHOPIFY_APPS,
  resolveRuntimeReleaseProfile,
} from '../../packages/shopify/src/runtime-release-profile.ts';
import type { ReleaseAppendInput } from './append.mts';
import { qualifyReleaseAppendInput } from './append.mts';
import { SyntheticOwnerRequest, SyntheticOwnerResponse } from './boundary-fixture.mts';
import type { Reservation } from './collector.mts';
import { collectFreshTrustedRelease } from './collector.mts';
import { fixture } from './collector-fixture.mts';
import type { ManagementObservation, RemoteApp } from './management-worker.mts';
import { runManagementReads } from './management-worker.mts';
import { createOwnerHttps } from './owner-https.mts';
import { assertProfileAppIdentity, releaseProfile, releaseProfileNames, SHOPIFY_APPS } from './profiles.mts';
import { createReleaseVerificationServer } from './server.mts';
import { array, object, required, text } from './validation.mts';

test('selected UI candidate preserves native Function, webhook, proxy and extension identity contracts', () => {
  assert.equal(selectedModules.length, privacyModules.length);
  for (const module of selectedModules) {
    const previous = required(privacyModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = previous;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle === 'insignia') continue; // Theme bytes intentionally change; profile digest binds all files.
    if (module.handle === 'app_home') {
      assert.deepEqual(config, { app_url: 'https://insignia-app.optidigi.nl/admin/home', embedded: true });
    } else if (module.handle === 'app_access') {
      const access = object(config),
        previousAccess = object(previousConfig);
      assert.deepEqual(text(access.scopes).split(',').sort(), text(previousAccess.scopes).split(',').sort());
      const { scopes: _scopes, ...settings } = access;
      const { scopes: _previousScopes, ...previousSettings } = previousAccess;
      assert.deepEqual(settings, previousSettings);
    } else assert.deepEqual(config, previousConfig);
  }
});

test('refresh candidate changes only theme bytes and preserves every native module identity', () => {
  assert.equal(refreshModules.length, selectedModules.length);
  for (const module of refreshModules) {
    const previous = required(selectedModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = previous;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('native theme candidate changes only theme configuration and preserves every existing module identity', () => {
  assert.equal(nativeThemeModules.length, refreshModules.length);
  for (const module of nativeThemeModules) {
    const previous = required(refreshModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = previous;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('corrected native candidate preserves every module identity and changes only its complete-element theme files', () => {
  assert.equal(fixedModules.length, nativeThemeModules.length);
  for (const module of fixedModules) {
    const previous = required(nativeThemeModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = previous;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('native cart candidate adds exactly one version and preserves all identities and non-theme configurations', () => {
  assert.equal(cartModules.length, 14);
  const handles = cartModules.map(({ handle }) => handle);
  assert.deepEqual(handles, [...handles].sort(), 'Frozen module arrays use canonical handle order');
  assert.deepEqual(new Set(cartBinding.versionIds), new Set([...fixedBinding.versionIds, '1199122513921']));
  for (const module of cartModules) {
    const prior = required(fixedModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = prior;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('corrected cleanup candidate preserves all original identities and retains both new inactive-version facts', () => {
  assert.equal(selectedOnlyModules.length, 14);
  const handles = selectedOnlyModules.map(({ handle }) => handle);
  assert.deepEqual(handles, [...handles].sort());
  assert.deepEqual(
    new Set(selectedOnlyBinding.versionIds),
    new Set([...cartBinding.versionIds, '1199165767681', '1199166783489']),
  );
  for (const module of selectedOnlyModules) {
    const prior = required(cartModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = prior;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('behavior candidate preserves original identities and extends only its own exact inventory', () => {
  assert.equal(behaviorModules.length, 14);
  const handles = behaviorModules.map(({ handle }) => handle);
  assert.deepEqual(handles, [...handles].sort());
  assert.equal(behaviorBinding.versionIds.length, 22);
  assert.deepEqual(new Set(behaviorBinding.versionIds), new Set([...selectedOnlyBinding.versionIds, '1199244476417']));
  for (const module of behaviorModules) {
    const prior = required(selectedOnlyModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = prior;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('parity candidate preserves identities and exactly extends its own inventory', () => {
  assert.equal(parityModules.length, 14);
  const handles = parityModules.map(({ handle }) => handle);
  assert.deepEqual(handles, [...handles].sort());
  assert.equal(parityBinding.versionIds.length, 23);
  assert.deepEqual(new Set(parityBinding.versionIds), new Set([...behaviorBinding.versionIds, '1199503441921']));
  for (const module of parityModules) {
    const prior = required(behaviorModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = prior;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('performance candidate preserves identities and exactly extends the prior inventory', () => {
  assert.equal(performanceModules.length, 14);
  const handles = performanceModules.map(({ handle }) => handle);
  assert.deepEqual(handles, [...handles].sort());
  assert.equal(performanceBinding.versionIds.length, 24);
  assert.deepEqual(new Set(performanceBinding.versionIds), new Set([...parityBinding.versionIds, '1199754706945']));
  for (const module of performanceModules) {
    const prior = required(parityModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = prior;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('speed candidate preserves identities and exactly extends the prior inventory', () => {
  assert.equal(speedModules.length, 14);
  const handles = speedModules.map(({ handle }) => handle);
  assert.deepEqual(handles, [...handles].sort());
  assert.equal(speedBinding.versionIds.length, 25);
  assert.deepEqual(new Set(speedBinding.versionIds), new Set([...performanceBinding.versionIds, '1199807692801']));
  for (const module of speedModules) {
    const prior = required(performanceModules.find(({ handle }) => handle === module.handle));
    const { config, ...identity } = module;
    const { config: previousConfig, ...previousIdentity } = prior;
    assert.deepEqual(identity, previousIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, previousConfig);
  }
});

test('recovery candidate preserves every native identity and the exact complete inventory', () => {
  assert.equal(recoveryModules.length, 14);
  assert.deepEqual(
    recoveryModules.map((m) => m.handle),
    recoveryModules.map((m) => m.handle).sort(),
  );
  assert.deepEqual(new Set(recoveryBinding.versionIds), new Set([...speedBinding.versionIds, '1199953805313']));
  for (const module of recoveryModules) {
    const prior = required(speedModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});

test('startup candidate preserves native identities and exactly extends the complete recovery inventory', () => {
  assert.equal(startupModules.length, 14);
  assert.deepEqual(
    startupModules.map((m) => m.handle),
    startupModules.map((m) => m.handle).sort(),
  );
  assert.equal(startupBinding.versionIds.length, 27);
  assert.deepEqual(new Set(startupBinding.versionIds), new Set([...recoveryBinding.versionIds, '1200333160449']));
  for (const module of startupModules) {
    const prior = required(recoveryModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});

test('Review/cart candidate preserves native identities and exactly extends the startup inventory', () => {
  assert.equal(reviewCartModules.length, 14);
  assert.deepEqual(
    reviewCartModules.map((m) => m.handle),
    reviewCartModules.map((m) => m.handle).sort(),
  );
  assert.equal(reviewCartBinding.versionIds.length, 28);
  assert.deepEqual(new Set(reviewCartBinding.versionIds), new Set([...startupBinding.versionIds, '1200729554945']));
  for (const module of reviewCartModules) {
    const prior = required(startupModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});
test('Loading/handoff candidate preserves native identities and exactly extends the Review/cart inventory', () => {
  assert.equal(loadingModules.length, 14);
  assert.deepEqual(
    loadingModules.map((m) => m.handle),
    loadingModules.map((m) => m.handle).sort(),
  );
  assert.equal(loadingBinding.versionIds.length, 29);
  assert.deepEqual(new Set(loadingBinding.versionIds), new Set([...reviewCartBinding.versionIds, '1201128341505']));
  for (const module of loadingModules) {
    const prior = required(reviewCartModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});

test('Review navigation candidate preserves identities and exactly extends the loading inventory', () => {
  assert.equal(reviewNavBinding.moduleHash, '0b8452cc5cfbe750f9bb871f03ae6a2474daaec3a30c5158cee4d0dd37e29dab');
  assert.equal(reviewNavModules.length, 14);
  assert.deepEqual(
    reviewNavModules.map((m) => m.handle),
    reviewNavModules.map((m) => m.handle).sort(),
  );
  assert.equal(reviewNavBinding.versionIds.length, 30);
  assert.deepEqual(new Set(reviewNavBinding.versionIds), new Set([...loadingBinding.versionIds, '1201192632321']));
  for (const module of reviewNavModules) {
    const prior = required(loadingModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});

test('canonical candidate preserves identities and extends the complete inventory by one inactive version', () => {
  assert.equal(canonicalModules.length, 14);
  assert.equal(canonicalBinding.moduleHash, '0f3738b9ac2859f77614006440b78ffa6aacd3e4219c2fecb801758dcc379e25');
  assert.equal(canonicalBinding.versionIds.length, 31);
  assert.deepEqual(new Set(canonicalBinding.versionIds), new Set([...reviewNavBinding.versionIds, '1201385144321']));
  assert.deepEqual(
    canonicalModules.map((m) => m.handle),
    canonicalModules.map((m) => m.handle).sort(),
  );
  for (const module of canonicalModules) {
    const prior = required(reviewNavModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});
test('cart repair candidate preserves identities and extends the complete inventory by one inactive version', () => {
  assert.equal(cartRepairModules.length, 14);
  assert.equal(cartRepairBinding.moduleHash, 'b90b62c0ebd602c4b20141379feaa9d3c6d33e615103e991da5d04bd13817064');
  assert.equal(cartRepairBinding.versionIds.length, 32);
  assert.deepEqual(new Set(cartRepairBinding.versionIds), new Set([...canonicalBinding.versionIds, '1202503778305']));
  assert.deepEqual(
    cartRepairModules.map((m) => m.handle),
    cartRepairModules.map((m) => m.handle).sort(),
  );
  for (const module of cartRepairModules) {
    const prior = required(canonicalModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});
test('functions renew candidate preserves identities and changes only theme and Function artifacts', () => {
  assert.equal(functionsRenewModules.length, 14);
  assert.equal(functionsRenewBinding.moduleHash, '6bbac54719093f8ab867fe199e70bddf5b7e40f4b6404c046d4deb74b573cb9a');
  assert.equal(functionsRenewBinding.versionIds.length, 33);
  assert.deepEqual(
    new Set(functionsRenewBinding.versionIds),
    new Set([...cartRepairBinding.versionIds, '1202733449217']),
  );
  assert.deepEqual(
    functionsRenewModules.map((m) => m.handle),
    functionsRenewModules.map((m) => m.handle).sort(),
  );
  const queryHash = (config: unknown) =>
    createHash('sha256')
      .update(String(required(array(object(config).targets)[0] as { input_query?: unknown }).input_query), 'utf8')
      .digest('hex');
  const renewed = {
    'insignia-experimental-v2-transform': {
      query: '8d93a08697dd56e4aa3f857c3509e4d828a5f4195cb2e8cd878749c3e5729053',
      wasmBytes: 181233,
    },
    'insignia-experimental-v2-validation': {
      query: '5baff05ac4b1967bc7c9b461b7d6a8956344ddd8c9233708534e8814b34ebcc4',
      wasmBytes: 183624,
    },
  } as const;
  for (const module of functionsRenewModules) {
    const prior = required(cartRepairModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.type === 'function') {
      const expected = renewed[module.handle as keyof typeof renewed];
      assert(expected);
      assert.equal(queryHash(config), expected.query);
      const metadata = object(object(config).module_metadata);
      assert.equal(metadata.module_wasm_size_bytes, expected.wasmBytes);
      assert.notEqual(object(config).module_id, object(oldConfig).module_id);
      const unversioned = (value: unknown) => {
        const { module_id: _id, module_metadata, targets, ...rest } = object(value);
        const { module_wasm_size_bytes: _w, module_compiled_size_bytes: _c, ...meta } = object(module_metadata);
        const [target] = array(targets);
        const { input_query: _q, ...targetRest } = object(target);
        return { ...rest, meta, target: targetRest };
      };
      assert.deepEqual(unversioned(config), unversioned(oldConfig));
    } else if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});
test('Market dialog candidate changes only the theme asset files', () => {
  assert.equal(marketDialogBinding.versionId, '1264361504769');
  assert.deepEqual(marketDialogBinding.versionIds, [...networkAccessBinding.versionIds, '1264361504769']);
  const withoutAssets = (modules: typeof marketDialogModules | typeof networkAccessModules) =>
    modules.map((module) => {
      if (module.type !== 'theme_app_extension') return module;
      const theme = object(object(module.config).theme_extension);
      const { assets, ...files } = object(theme.files);
      return { ...module, config: { ...module.config, theme_extension: { ...theme, files } } };
    });
  assert.deepEqual(withoutAssets(marketDialogModules), withoutAssets(networkAccessModules));
  assert.notDeepEqual(marketDialogModules, networkAccessModules);
});
test('network access candidate adds only the declared production R2 origin', () => {
  assert.equal(networkAccessBinding.versionId, '1263405170689');
  assert.deepEqual(networkAccessBinding.versionIds, [...reviewMarketBinding.versionIds, '1263405170689']);
  assert.equal(networkAccessModules.length, 15);
  assert.deepEqual(
    networkAccessModules.filter((module) => module.handle !== 'network_access'),
    reviewMarketModules,
  );
  const module = networkAccessModules.find((row) => row.handle === 'network_access');
  assert.equal(module?.type, 'network_access');
  assert.deepEqual(module?.config, {
    network_access: { allowed_sources: ['https://97984dbfba2fd91f42a4c3fb90fcad09.eu.r2.cloudflarestorage.com'] },
  });
});
test('review Market candidate changes only Shopify theme assets', () => {
  assert.equal(reviewMarketBinding.versionId, '1263125463041');
  assert.deepEqual(reviewMarketBinding.versionIds, [...scope60Binding.versionIds, '1263125463041']);
  assert.equal(reviewMarketModules.length, 14);
  const themeIndex = scope60Modules.findIndex((module) => module.type === 'theme_app_extension');
  const previous = object(object(scope60Modules[themeIndex]?.config).theme_extension);
  const current = object(object(reviewMarketModules[themeIndex]?.config).theme_extension);
  const { assets: previousAssets, ...previousFiles } = object(previous.files);
  const { assets: currentAssets, ...currentFiles } = object(current.files);
  assert.notDeepEqual(previousAssets, currentAssets);
  assert.deepEqual(previousFiles, currentFiles);
  const normalize = (modules: typeof scope60Modules | typeof reviewMarketModules) =>
    modules.map((module, index) => (index === themeIndex ? { ...module, config: null } : module));
  assert.deepEqual(normalize(reviewMarketModules), normalize(scope60Modules));
  assert.deepEqual(
    { ...reviewMarketModules[themeIndex], config: null },
    { ...scope60Modules[themeIndex], config: null },
  );
});

test('scope60 candidate is module-identical to the no-all-orders release', () => {
  assert.equal(scope60Binding.moduleHash, noAllOrdersBinding.moduleHash);
  assert.equal(scope60Binding.versionId, '1257303638017');
  assert.deepEqual(new Set(scope60Binding.versionIds), new Set([...noAllOrdersBinding.versionIds, '1257303638017']));
  assert.deepEqual(scope60Modules, noAllOrdersModules);
});

test('no-all-orders release changes only the required scopes', () => {
  assert.equal(noAllOrdersModules.length, 14);
  assert.equal(noAllOrdersBinding.moduleHash, 'bc9f901c8317219b603b11655fafdcfe63f9c7d698de2d8245b240519cb5199e');
  assert.equal(noAllOrdersBinding.versionId, '1248762724353');
  assert.deepEqual(new Set(noAllOrdersBinding.versionIds), new Set([...batchBinding.versionIds, '1248762724353']));
  const prior = new Map(batchModules.map((m) => [m.handle, m]));
  for (const module of noAllOrdersModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'app_access') {
      assert.deepEqual(
        { ...module, config: { ...module.config, scopes: undefined } },
        { ...old, config: { ...old.config, scopes: undefined } },
      );
      assert.equal(old.config.scopes, `read_all_orders,${module.config.scopes}`);
    } else assert.deepEqual(module, old);
  }
});

test('batch candidate changes only the theme module', () => {
  assert.equal(batchModules.length, 14);
  assert.equal(batchBinding.moduleHash, 'f019dff22a1bc0fa2e17e36f543730d7723b14673cf6aa933335cd28bfa408bd');
  assert.equal(batchBinding.versionId, '1234668191745');
  assert.deepEqual(new Set(batchBinding.versionIds), new Set([...namesBinding.versionIds, '1234668191745']));
  const prior = new Map(namesModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of batchModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension')
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
    else assert.deepEqual(module, old);
  }
});
test('merchant-facing-names candidate changes only the theme module and the Function titles', () => {
  assert.equal(namesModules.length, 14);
  assert.equal(namesBinding.moduleHash, 'bb5e99a61029533327cdd09245d502b47d960ce3267cd717ad5c63b99086de88');
  assert.equal(namesBinding.versionId, '1234277105665');
  assert.deepEqual(new Set(namesBinding.versionIds), new Set([...reinstallBinding.versionIds, '1234277105665']));
  const prior = new Map(reinstallModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  const titles: Record<string, [string, string]> = {
    'insignia-experimental-v2-transform': [
      'Insignia cart transform',
      'Applies the Insignia customization price to each customized cart line.',
    ],
    'insignia-experimental-v2-validation': [
      'Insignia cart validation',
      'Blocks checkout when a customized cart line is not validly priced by Insignia.',
    ],
  };
  for (const module of namesModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension')
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
    else if (module.type === 'function') {
      const { config, ...identity } = module,
        { config: oldConfig, ...oldIdentity } = old;
      assert.deepEqual(identity, oldIdentity);
      const { title, description, module_id: _id, ...rest } = object(config);
      const { module_id: _oldId, title: _t, description: _d, ...oldRest } = object(oldConfig);
      assert.deepEqual([title, description], titles[module.handle]);
      assert.deepEqual(rest, oldRest);
    } else assert.deepEqual(module, old);
  }
});
test('reinstall-batch candidate changes only the theme module', () => {
  assert.equal(reinstallModules.length, 14);
  assert.equal(reinstallBinding.moduleHash, 'b9a12a0f9530912250809b5389f0dad4e9e361dfce8c6530be411317994a71fe');
  assert.equal(reinstallBinding.versionId, '1232902225921');
  assert.deepEqual(new Set(reinstallBinding.versionIds), new Set([...cartFixBinding.versionIds, '1232902225921']));
  const prior = new Map(cartFixModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of reinstallModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension')
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
    else assert.deepEqual(module, old);
  }
});
test('cart-fix candidate changes only the theme module', () => {
  assert.equal(cartFixModules.length, 14);
  assert.equal(cartFixBinding.moduleHash, '537ddb65cb8c636804b620db0eed793b7f71fe3e66f8cb6b65c9af2d56e14064');
  assert.equal(cartFixBinding.versionId, '1227332452353');
  assert.deepEqual(new Set(cartFixBinding.versionIds), new Set([...uiFixBinding.versionIds, '1227332452353']));
  const prior = new Map(uiFixModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of cartFixModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension')
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
    else assert.deepEqual(module, old);
  }
});
test('UI-batch candidate changes only the theme module', () => {
  assert.equal(uiFixModules.length, 14);
  assert.equal(uiFixBinding.moduleHash, 'dceb379b1a01315fb181c34becebfd49b37db916cc65f396db20401e7ba3b087');
  assert.equal(uiFixBinding.versionId, '1226879205377');
  assert.deepEqual(new Set(uiFixBinding.versionIds), new Set([...allOrdersBinding.versionIds, '1226879205377']));
  const prior = new Map(allOrdersModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of uiFixModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension')
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
    else assert.deepEqual(module, old);
  }
});
test('read_all_orders candidate adds only that required scope', () => {
  assert.equal(allOrdersModules.length, 14);
  assert.equal(allOrdersBinding.moduleHash, 'd9d8706fb161139d2390141f4a00605a19c496035662b0717af8302218ace8bb');
  assert.equal(allOrdersBinding.versionId, '1225110192129');
  assert.deepEqual(new Set(allOrdersBinding.versionIds), new Set([...scopesBinding.versionIds, '1225110192129']));
  const prior = new Map(scopesModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of allOrdersModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'app_access') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      assert.deepEqual(module.config, {
        ...old.config,
        scopes:
          'read_all_orders,read_markets,read_orders,read_publications,write_app_proxy,write_cart_transforms,write_products,write_validations',
      });
    } else assert.deepEqual(module, old);
  }
});
test('scopes candidate changes only the app_access scopes', () => {
  assert.equal(scopesModules.length, 14);
  assert.equal(scopesBinding.moduleHash, '9429bdba56281054010f3534a38922af5e80f31b98fbe8933ea9dc9f4a4b948f');
  assert.equal(scopesBinding.versionId, '1222703742977');
  assert.deepEqual(new Set(scopesBinding.versionIds), new Set([...designerBinding.versionIds, '1222703742977']));
  const prior = new Map(designerModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of scopesModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'app_access') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      assert.deepEqual(module.config, {
        ...old.config,
        scopes:
          'read_markets,read_orders,read_publications,write_app_proxy,write_cart_transforms,write_products,write_validations',
        optional_scopes: ['read_product_listings'],
      });
    } else assert.deepEqual(module, old);
  }
});
test('designer candidate changes only theme assets', () => {
  assert.equal(designerModules.length, 14);
  assert.equal(designerBinding.moduleHash, '6bade0652e0ebbca8099e71adc1a5874b8277245a0419c8707b05937d63f67cc');
  assert.equal(designerBinding.versionId, '1222232834049');
  assert.deepEqual(new Set(designerBinding.versionIds), new Set([...merchantBatchBinding.versionIds, '1222232834049']));
  assert.deepEqual(
    designerModules.map((m) => m.handle),
    designerModules.map((m) => m.handle).sort(),
  );
  const prior = new Map(merchantBatchModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of designerModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      type ThemeConfig = { theme_extension: { files: Record<string, unknown> } };
      const files = (module.config as unknown as ThemeConfig).theme_extension.files;
      const oldFiles = (old.config as unknown as ThemeConfig).theme_extension.files;
      assert.deepEqual(files.blocks, oldFiles.blocks);
      assert.deepEqual(files.snippets, oldFiles.snippets);
      assert.deepEqual(files.locales, oldFiles.locales);
      assert.notDeepEqual(files.assets, oldFiles.assets);
    } else assert.deepEqual(module, old);
  }
});
test('merchant-batch candidate changes only theme assets', () => {
  assert.equal(merchantBatchModules.length, 14);
  assert.equal(merchantBatchBinding.moduleHash, 'a3809ff58bcec22361d845c75fb7769f09f0b0f84ebfb1d7f67dad8f6eda72cd');
  assert.equal(merchantBatchBinding.versionId, '1211378860033');
  assert.deepEqual(
    new Set(merchantBatchBinding.versionIds),
    new Set([...a11yQuantityBinding.versionIds, '1211378860033']),
  );
  assert.deepEqual(
    merchantBatchModules.map((m) => m.handle),
    merchantBatchModules.map((m) => m.handle).sort(),
  );
  const prior = new Map(a11yQuantityModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of merchantBatchModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      type ThemeConfig = { theme_extension: { files: Record<string, unknown> } };
      const files = (module.config as unknown as ThemeConfig).theme_extension.files;
      const oldFiles = (old.config as unknown as ThemeConfig).theme_extension.files;
      assert.deepEqual(files.blocks, oldFiles.blocks);
      assert.deepEqual(files.snippets, oldFiles.snippets);
      assert.deepEqual(files.locales, oldFiles.locales);
      assert.notDeepEqual(files.assets, oldFiles.assets);
    } else assert.deepEqual(module, old);
  }
});
test('a11y-quantity candidate changes only theme assets', () => {
  assert.equal(a11yQuantityModules.length, 14);
  assert.equal(a11yQuantityBinding.moduleHash, '43ee5457162e96740d3a2e2553b18388dc0e23e1fd16c3c34371267c4e10b6b9');
  assert.equal(a11yQuantityBinding.versionId, '1207622696961');
  assert.deepEqual(
    new Set(a11yQuantityBinding.versionIds),
    new Set([...sessionDraftsBinding.versionIds, '1207622696961']),
  );
  assert.deepEqual(
    a11yQuantityModules.map((m) => m.handle),
    a11yQuantityModules.map((m) => m.handle).sort(),
  );
  const prior = new Map(sessionDraftsModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of a11yQuantityModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      type ThemeConfig = { theme_extension: { files: Record<string, unknown> } };
      const files = (module.config as unknown as ThemeConfig).theme_extension.files;
      const oldFiles = (old.config as unknown as ThemeConfig).theme_extension.files;
      assert.deepEqual(files.blocks, oldFiles.blocks);
      assert.deepEqual(files.snippets, oldFiles.snippets);
      assert.deepEqual(files.locales, oldFiles.locales);
      assert.notDeepEqual(files.assets, oldFiles.assets);
    } else assert.deepEqual(module, old);
  }
});

test('session-drafts candidate changes only theme assets and the German locale', () => {
  assert.equal(sessionDraftsModules.length, 14);
  assert.equal(sessionDraftsBinding.moduleHash, 'dc980bc16e722a846d63ded7e3443cb88dba9527d7cf3d30022385f6af598179');
  assert.equal(sessionDraftsBinding.versionId, '1206211837953');
  assert.deepEqual(
    new Set(sessionDraftsBinding.versionIds),
    new Set([...repairMessagesBinding.versionIds, '1206211837953']),
  );
  assert.deepEqual(
    sessionDraftsModules.map((m) => m.handle),
    sessionDraftsModules.map((m) => m.handle).sort(),
  );
  const prior = new Map(repairMessagesModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of sessionDraftsModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      type ThemeConfig = { theme_extension: { files: Record<string, unknown> } };
      const files = (module.config as unknown as ThemeConfig).theme_extension.files;
      const oldFiles = (old.config as unknown as ThemeConfig).theme_extension.files;
      assert.deepEqual(files.blocks, oldFiles.blocks);
      assert.deepEqual(files.snippets, oldFiles.snippets);
      const locales = files.locales as Record<string, unknown>;
      const oldLocales = oldFiles.locales as Record<string, unknown>;
      assert.deepEqual(Object.keys(locales).sort(), Object.keys(oldLocales).sort());
      assert.deepEqual(
        Object.keys(locales).filter((name) => JSON.stringify(locales[name]) !== JSON.stringify(oldLocales[name])),
        ['de.json'],
      );
      assert.notDeepEqual(files.assets, oldFiles.assets);
    } else assert.deepEqual(module, old);
  }
});

test('repair-messages candidate changes only theme assets', () => {
  assert.equal(repairMessagesModules.length, 14);
  assert.equal(repairMessagesBinding.moduleHash, 'eb500b6c214f220d99e63ba6eb41bc97054bf1d94d296226356672bda2892ef2');
  assert.equal(repairMessagesBinding.versionId, '1205994881025');
  assert.deepEqual(
    new Set(repairMessagesBinding.versionIds),
    new Set([...buyerFixesBinding.versionIds, '1205994881025']),
  );
  assert.deepEqual(
    repairMessagesModules.map((m) => m.handle),
    repairMessagesModules.map((m) => m.handle).sort(),
  );
  const prior = new Map(buyerFixesModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of repairMessagesModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      type ThemeConfig = { theme_extension: { files: Record<string, unknown> } };
      const files = (module.config as unknown as ThemeConfig).theme_extension.files;
      const oldFiles = (old.config as unknown as ThemeConfig).theme_extension.files;
      assert.deepEqual(files.blocks, oldFiles.blocks);
      assert.deepEqual(files.snippets, oldFiles.snippets);
      assert.deepEqual(files.locales, oldFiles.locales);
      assert.notDeepEqual(files.assets, oldFiles.assets);
    } else assert.deepEqual(module, old);
  }
});

test('buyer-fixes candidate changes only theme assets', () => {
  assert.equal(buyerFixesModules.length, 14);
  assert.equal(buyerFixesBinding.moduleHash, '83f73e0202c709902476dae6947257c981a6cadb41cfb5b82b0155144d616a81');
  assert.equal(buyerFixesBinding.versionId, '1205760688129');
  assert.deepEqual(
    new Set(buyerFixesBinding.versionIds),
    new Set([...canonicalHostBinding.versionIds, '1205760688129']),
  );
  assert.deepEqual(
    buyerFixesModules.map((m) => m.handle),
    buyerFixesModules.map((m) => m.handle).sort(),
  );
  const prior = new Map(canonicalHostModules.map((m) => [m.handle, m]));
  assert.equal(prior.size, 14);
  for (const module of buyerFixesModules) {
    const old = required(prior.get(module.handle));
    if (module.type === 'theme_app_extension') {
      assert.deepEqual({ ...module, config: undefined }, { ...old, config: undefined });
      type ThemeConfig = { theme_extension: { files: Record<string, unknown> } };
      const files = (module.config as unknown as ThemeConfig).theme_extension.files;
      const oldFiles = (old.config as unknown as ThemeConfig).theme_extension.files;
      assert.deepEqual(files.blocks, oldFiles.blocks);
      assert.deepEqual(files.snippets, oldFiles.snippets);
      assert.deepEqual(files.locales, oldFiles.locales);
      assert.notDeepEqual(files.assets, oldFiles.assets);
    } else assert.deepEqual(module, old);
  }
});

test('canonical-host candidate changes only the app host', () => {
  assert.equal(canonicalHostModules.length, 14);
  assert.equal(canonicalHostBinding.moduleHash, '6599faf690ed74df94e4b99204de391f49990a39021abf8196fe4fbafee27714');
  assert.equal(canonicalHostBinding.versionId, '1203782746113');
  assert.deepEqual(
    new Set(canonicalHostBinding.versionIds),
    new Set([...cartLineV3Binding.versionIds, '1203782746113']),
  );
  assert.deepEqual(
    canonicalHostModules.map((m) => m.handle),
    canonicalHostModules.map((m) => m.handle).sort(),
  );
  const swap = (value: unknown) =>
    JSON.parse(
      JSON.stringify(value).replaceAll('https://insignia-app.optidigi.nl', 'https://app.insigniacustomizer.com'),
    );
  // Webhook subscription registrations are keyed by topic and URI, so only their identities move with the host.
  const key = (m: { type: string; handle: string; registrationId: string }) =>
    m.type === 'webhook_subscription' ? swap(m.registrationId) : m.handle;
  const prior = new Map(cartLineV3Modules.map((m) => [key(m), m]));
  assert.equal(prior.size, 14);
  for (const module of canonicalHostModules) {
    const old = required(prior.get(key(module)));
    assert.deepEqual(module.config, swap(old.config));
    assert.equal(module.type, old.type);
    if (module.type !== 'webhook_subscription') assert.deepEqual(module, swap(old));
    if (module.type === 'function' || module.type === 'theme_app_extension') assert.deepEqual(module, old);
  }
  assert.ok(!JSON.stringify(canonicalHostModules).includes('insignia-app.optidigi.nl'));
});

test('cart-line v3 candidate preserves identities and changes only theme and Function artifacts', () => {
  assert.equal(cartLineV3Modules.length, 14);
  assert.equal(cartLineV3Binding.moduleHash, 'dd76c50a573e7c6cdb7b42555fdbc36e1edda5189c75b876f4f81d92f66c447f');
  assert.equal(cartLineV3Binding.versionIds.length, 34);
  assert.deepEqual(
    new Set(cartLineV3Binding.versionIds),
    new Set([...functionsRenewBinding.versionIds, '1202999689217']),
  );
  assert.deepEqual(
    cartLineV3Modules.map((m) => m.handle),
    cartLineV3Modules.map((m) => m.handle).sort(),
  );
  const queryHash = (config: unknown) =>
    createHash('sha256')
      .update(String(required(array(object(config).targets)[0] as { input_query?: unknown }).input_query), 'utf8')
      .digest('hex');
  const v3 = {
    'insignia-experimental-v2-transform': {
      query: '02ab5bcee805fba94dff9309a2e55cb1998651ca42fdba8564872ba891fd16ac',
      wasmBytes: 183604,
    },
    'insignia-experimental-v2-validation': {
      query: '5867e61f07dbb4d6417df401b5ffbc47f0175eca1d00f7792621150713b18d7e',
      wasmBytes: 181608,
    },
  } as const;
  for (const module of cartLineV3Modules) {
    const prior = required(functionsRenewModules.find((m) => m.handle === module.handle));
    const { config, ...identity } = module,
      { config: oldConfig, ...oldIdentity } = prior;
    assert.deepEqual(identity, oldIdentity);
    if (module.type === 'function') {
      const expected = v3[module.handle as keyof typeof v3];
      assert(expected);
      assert.equal(queryHash(config), expected.query);
      assert.notEqual(queryHash(config), queryHash(oldConfig));
      const metadata = object(object(config).module_metadata);
      assert.equal(metadata.module_wasm_size_bytes, expected.wasmBytes);
      assert.notEqual(object(config).module_id, object(oldConfig).module_id);
      const unversioned = (value: unknown) => {
        const { module_id: _id, module_metadata, targets, ...rest } = object(value);
        const { module_wasm_size_bytes: _w, module_compiled_size_bytes: _c, ...meta } = object(module_metadata);
        const [target] = array(targets);
        const { input_query: _q, ...targetRest } = object(target);
        return { ...rest, meta, target: targetRest };
      };
      assert.deepEqual(unversioned(config), unversioned(oldConfig));
    } else if (module.handle !== 'insignia') assert.deepEqual(config, oldConfig);
  }
});
test('the dependency refresh selects the exact new Function build and retains the cart-line v3 queries', () => {
  const runtime = resolveRuntimeReleaseProfile('native-dependency-refresh-4991bcf9');
  const release = releaseProfile(runtime.name);
  const previous = releaseProfile('native-designer-intent-8e69c5ef');
  assert.equal(runtime.activeVersionRef, '1267604848641');
  assert.equal(release.versionId, runtime.activeVersionRef);
  assert.equal(release.functions.sourceCommit, runtime.functionsSourceCommit);
  assert.equal(release.functions.sourceCommit, '4991bcf9043764aabf28b0c040d5b71609c7a8c0');
  assert.deepEqual(release.versionIds, [...previous.versionIds, runtime.activeVersionRef]);
  for (const kind of ['transform', 'validation'] as const) {
    assert.equal(release.functions[kind].inputQuerySha256, previous.functions[kind].inputQuerySha256);
    assert.notEqual(release.functions[kind].wasmSha256, previous.functions[kind].wasmSha256);
  }
  assert.equal(
    release.functions.transform.wasmSha256,
    '98f240a894be1860c8491f01c1004d673ebf7ddda52c86ecb8ca716834680b1a',
  );
  assert.equal(
    release.functions.validation.wasmSha256,
    '9eaf1dcb9004f484ae791ba99d0edbff27d9fe4991ee919fcffd7c716d9c7732',
  );
});

const runtimeProfileNames = [
  'native-cart-line-v3-aa3b6166',
  'native-functions-renew-8fffc9de',
  'native-cart-repair-eb386d22',
  'native-canonical-313b12ad',
  'native-review-nav-8a7ee446',
  'native-loading-defd05b0',
  'native-review-cart-1f4595f',
  'native-startup-771bb8f',
  'native-recovery-e2c3dc5',
  'native-speed-e52be93',
  'native-performance-b2729a6',
  'native-parity-466a687',
  'native-behavior-6b6c15e',
  'native-selected-fixed-81830c6',
  'native-cart-fd9cc61',
  'native-fixed-5c04fa8',
  'native-theme-ced0143',
  'selected-ui-aab4a4b',
  'selected-ui-f48efa2',
  'm5-functions-9c2e56b42fbf',
  'm8-read-orders-617057f',
  'm8-app-proxy-3d2a02e',
  'm8-theme-c8d8713',
  'm8-cookie-91b35ab',
  'm8-preview-28443bd',
  'lean-markets-7b17cd9',
  'lean-privacy-theme-23fd116',
] as const;
test('each profile names the Function artifacts its runtime profile admits', () => {
  const original = {
    sourceCommit: '9b94149272d1b62c34f44dda3bde209e80b4ae22',
    transform: {
      inputQuerySha256: '8d93a08697dd56e4aa3f857c3509e4d828a5f4195cb2e8cd878749c3e5729053',
      wasmSha256: '49248769ae4ce578af7c5e7fa77f8c230c8fd4f45b2d673c22cfed87ff946576',
    },
    validation: {
      inputQuerySha256: 'a0cd5d7262514c134efc8e9ce964b25b877ce56fc10d0cba6bdd1af82f2dc8c5',
      wasmSha256: '3193f60bbb29cdc473ce7ae73e88d1064ca7be2f03da2aade4e17ae1390366c6',
    },
  };
  assert.deepEqual(releaseProfile('native-cart-line-v3-aa3b6166').functions, {
    sourceCommit: 'aa3b6166eb2b4679f27e1b7f128d914137ba8412',
    transform: {
      inputQuerySha256: '02ab5bcee805fba94dff9309a2e55cb1998651ca42fdba8564872ba891fd16ac',
      wasmSha256: '5c8708b578383d54f78b79534a3141515296f7b3864bce9852af0c678dbed677',
    },
    validation: {
      inputQuerySha256: '5867e61f07dbb4d6417df401b5ffbc47f0175eca1d00f7792621150713b18d7e',
      wasmSha256: '6c362b36a5cf3eba77dcf9accc64bf0ae3225d77c97dd01bcc9d3e0e1ea83de4',
    },
  });
  assert.deepEqual(releaseProfile('native-functions-renew-8fffc9de').functions, {
    sourceCommit: '8fffc9debc2bad4914aaa22dca82d8fdf272de5d',
    transform: {
      inputQuerySha256: '8d93a08697dd56e4aa3f857c3509e4d828a5f4195cb2e8cd878749c3e5729053',
      wasmSha256: 'f5979b61ba46c9ca315324500b1bedf806949ebf8fb8979494e0bdaf68e392f6',
    },
    validation: {
      inputQuerySha256: '5baff05ac4b1967bc7c9b461b7d6a8956344ddd8c9233708534e8814b34ebcc4',
      wasmSha256: '4a3e7495245e8716b976ff3c3816c4e144114883edd317afc38fdf84b369f9ec',
    },
  });
  for (const name of runtimeProfileNames) {
    const functions = releaseProfile(name).functions;
    if (name !== 'native-functions-renew-8fffc9de' && name !== 'native-cart-line-v3-aa3b6166')
      assert.deepEqual(functions, original);
    assert.equal(functions.sourceCommit, resolveRuntimeReleaseProfile(name).functionsSourceCommit);
    assert.equal(releaseProfile(name).versionId, resolveRuntimeReleaseProfile(name).activeVersionRef);
  }
});
for (const profile of [
  'native-cart-line-v3-aa3b6166',
  'native-functions-renew-8fffc9de',
  'native-cart-repair-eb386d22',
  'native-canonical-313b12ad',
  'native-review-nav-8a7ee446',
  'native-loading-defd05b0',
  'native-review-cart-1f4595f',
  'native-startup-771bb8f',
  'native-recovery-e2c3dc5',
  'native-speed-e52be93',
  'native-performance-b2729a6',
  'native-parity-466a687',
  'native-behavior-6b6c15e',
  'native-selected-fixed-81830c6',
  'native-cart-fd9cc61',
  'native-fixed-5c04fa8',
  'native-theme-ced0143',
  'selected-ui-aab4a4b',
  'selected-ui-f48efa2',
  'm8-read-orders-617057f',
  'm8-app-proxy-3d2a02e',
  'm8-theme-c8d8713',
  'm8-cookie-91b35ab',
  'm8-preview-28443bd',
  'lean-markets-7b17cd9',
  'lean-privacy-theme-23fd116',
]) {
  const v3 = profile === 'native-cart-line-v3-aa3b6166';
  const renew = v3 || profile === 'native-functions-renew-8fffc9de';
  const cartRepair = renew || profile === 'native-cart-repair-eb386d22';
  const inputQueries = v3
    ? {
        transform: '02ab5bcee805fba94dff9309a2e55cb1998651ca42fdba8564872ba891fd16ac',
        validation: '5867e61f07dbb4d6417df401b5ffbc47f0175eca1d00f7792621150713b18d7e',
      }
    : renew
      ? { validation: '5baff05ac4b1967bc7c9b461b7d6a8956344ddd8c9233708534e8814b34ebcc4' }
      : undefined;
  const canonical = cartRepair || profile === 'native-canonical-313b12ad';
  const reviewNav = canonical || profile === 'native-review-nav-8a7ee446';
  const loading = reviewNav || profile === 'native-loading-defd05b0';
  const reviewCart = loading || profile === 'native-review-cart-1f4595f';
  const startup = reviewCart || profile === 'native-startup-771bb8f';
  const recovery = startup || profile === 'native-recovery-e2c3dc5';
  const speed = recovery || profile === 'native-speed-e52be93';
  const performance = speed || profile === 'native-performance-b2729a6';
  const parity = performance || profile === 'native-parity-466a687';
  const behavior = parity || profile === 'native-behavior-6b6c15e';
  const selectedOnly = behavior || profile === 'native-selected-fixed-81830c6';
  const cart = selectedOnly || profile === 'native-cart-fd9cc61';
  const fixed = cart || profile === 'native-fixed-5c04fa8';
  const nativeTheme = fixed || profile === 'native-theme-ced0143';
  const refreshed = nativeTheme || profile === 'selected-ui-aab4a4b';
  const selected = refreshed || profile === 'selected-ui-f48efa2';
  const privacy = selected || profile === 'lean-privacy-theme-23fd116';
  const lean = privacy || profile === 'lean-markets-7b17cd9';
  const preview = lean || profile === 'm8-preview-28443bd';
  const cookie = preview || profile === 'm8-cookie-91b35ab';
  const theme = cookie || profile === 'm8-theme-c8d8713';
  const proxy = profile !== 'm8-read-orders-617057f';
  const versionId = v3
    ? '1202999689217'
    : renew
      ? '1202733449217'
      : cartRepair
        ? '1202503778305'
        : canonical
          ? '1201385144321'
          : reviewNav
            ? '1201192632321'
            : loading
              ? '1201128341505'
              : reviewCart
                ? '1200729554945'
                : startup
                  ? '1200333160449'
                  : recovery
                    ? '1199953805313'
                    : speed
                      ? '1199807692801'
                      : performance
                        ? '1199754706945'
                        : parity
                          ? '1199503441921'
                          : behavior
                            ? '1199244476417'
                            : selectedOnly
                              ? '1199166783489'
                              : cart
                                ? '1199122513921'
                                : fixed
                                  ? '1198986199041'
                                  : nativeTheme
                                    ? '1198938357761'
                                    : refreshed
                                      ? '1197668466689'
                                      : selected
                                        ? '1196974997505'
                                        : privacy
                                          ? '1171218169857'
                                          : lean
                                            ? '1169137696769'
                                            : preview
                                              ? '1168157736961'
                                              : cookie
                                                ? '1166710865921'
                                                : theme
                                                  ? '1166552825857'
                                                  : proxy
                                                    ? '1166090010625'
                                                    : '1165513097217';
  const modules = v3
    ? cartLineV3Modules
    : renew
      ? functionsRenewModules
      : cartRepair
        ? cartRepairModules
        : canonical
          ? canonicalModules
          : reviewNav
            ? reviewNavModules
            : loading
              ? loadingModules
              : reviewCart
                ? reviewCartModules
                : startup
                  ? startupModules
                  : recovery
                    ? recoveryModules
                    : speed
                      ? speedModules
                      : performance
                        ? performanceModules
                        : parity
                          ? parityModules
                          : behavior
                            ? behaviorModules
                            : selectedOnly
                              ? selectedOnlyModules
                              : cart
                                ? cartModules
                                : fixed
                                  ? fixedModules
                                  : nativeTheme
                                    ? nativeThemeModules
                                    : refreshed
                                      ? refreshModules
                                      : selected
                                        ? selectedModules
                                        : privacy
                                          ? privacyModules
                                          : lean
                                            ? leanMarketsModules
                                            : preview
                                              ? previewThemeModules
                                              : cookie
                                                ? cookieThemeModules
                                                : theme
                                                  ? themeModules
                                                  : proxy
                                                    ? proxyModules
                                                    : historicalM8Modules;
  const profileTest = (name: string, fn: TestFn) => test(`${profile}: ${name}`, fn);
  const prior = (versions: ReleaseAppendInput['activeObservation']['versions']) =>
    proxy
      ? [
          ...(v3
            ? [
                {
                  versionId: 'gid://shopify/Version/1202733449217',
                  versionTag: 'native-functions-renew-8fffc9de',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(renew
            ? [
                {
                  versionId: 'gid://shopify/Version/1202503778305',
                  versionTag: 'native-cart-repair-eb386d22',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(cartRepair
            ? [
                {
                  versionId: 'gid://shopify/Version/1201385144321',
                  versionTag: 'native-canonical-313b12ad',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(canonical
            ? [
                {
                  versionId: 'gid://shopify/Version/1201192632321',
                  versionTag: 'native-review-nav-8a7ee446',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(reviewNav
            ? [
                {
                  versionId: 'gid://shopify/Version/1201128341505',
                  versionTag: 'native-loading-defd05b0',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(loading
            ? [
                {
                  versionId: 'gid://shopify/Version/1200729554945',
                  versionTag: 'native-review-cart-1f4595f',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(reviewCart
            ? [
                {
                  versionId: 'gid://shopify/Version/1200333160449',
                  versionTag: 'native-startup-771bb8f',
                  status: 'inactive' as const,
                },
              ]
            : []),
          ...(startup
            ? [
                {
                  versionId: 'gid://shopify/Version/1199953805313',
                  versionTag: 'native-recovery-e2c3dc5',
                  status: 'inactive',
                },
              ]
            : []),
          ...(recovery
            ? [
                {
                  versionId: 'gid://shopify/Version/1199807692801',
                  versionTag: 'native-speed-e52be93',
                  status: 'inactive',
                },
              ]
            : []),
          ...(speed
            ? [
                {
                  versionId: 'gid://shopify/Version/1199754706945',
                  versionTag: 'native-performance-b2729a6',
                  status: 'inactive',
                },
              ]
            : []),
          ...(performance
            ? [
                {
                  versionId: 'gid://shopify/Version/1199503441921',
                  versionTag: 'native-parity-466a687',
                  status: 'inactive',
                },
              ]
            : []),
          ...(parity
            ? [
                {
                  versionId: 'gid://shopify/Version/1199244476417',
                  versionTag: 'native-behavior-6b6c15e',
                  status: 'inactive',
                },
              ]
            : []),
          ...(behavior
            ? [
                {
                  versionId: 'gid://shopify/Version/1199166783489',
                  versionTag: 'native-selected-fixed-81830c6',
                  status: 'inactive',
                },
              ]
            : []),
          ...(selectedOnly
            ? [
                {
                  versionId: 'gid://shopify/Version/1199165767681',
                  versionTag: 'native-selected-81830c6',
                  status: 'inactive',
                },
                {
                  versionId: 'gid://shopify/Version/1199122513921',
                  versionTag: 'native-cart-fd9cc61',
                  status: 'inactive',
                },
              ]
            : []),
          ...(cart
            ? [
                {
                  versionId: 'gid://shopify/Version/1198986199041',
                  versionTag: 'native-fixed-5c04fa8',
                  status: 'inactive',
                },
              ]
            : []),
          ...(fixed
            ? [
                {
                  versionId: 'gid://shopify/Version/1198938357761',
                  versionTag: 'native-theme-ced0143',
                  status: 'inactive',
                },
              ]
            : []),
          ...(nativeTheme
            ? [
                {
                  versionId: 'gid://shopify/Version/1197668466689',
                  versionTag: 'selected-ui-aab4a4b',
                  status: 'inactive',
                },
              ]
            : []),
          ...(refreshed
            ? [
                {
                  versionId: 'gid://shopify/Version/1196974997505',
                  versionTag: 'selected-ui-f48efa2',
                  status: 'inactive',
                },
              ]
            : []),
          ...(selected
            ? [
                {
                  versionId: 'gid://shopify/Version/1171218169857',
                  versionTag: 'lean-privacy-theme-23fd116',
                  status: 'inactive',
                },
              ]
            : []),
          ...(privacy
            ? [
                {
                  versionId: 'gid://shopify/Version/1169137696769',
                  versionTag: 'lean-markets-7b17cd9',
                  status: 'inactive',
                },
              ]
            : []),
          ...(lean
            ? [
                {
                  versionId: 'gid://shopify/Version/1168157736961',
                  versionTag: 'm8-preview-28443bd',
                  status: 'inactive',
                },
              ]
            : []),
          ...(preview
            ? [
                {
                  versionId: 'gid://shopify/Version/1166710865921',
                  versionTag: 'm8-cookie-91b35ab',
                  status: 'inactive',
                },
              ]
            : []),
          ...(cookie
            ? [{ versionId: 'gid://shopify/Version/1166552825857', versionTag: 'm8-theme-c8d8713', status: 'inactive' }]
            : []),
          ...(theme
            ? [
                {
                  versionId: 'gid://shopify/Version/1166090010625',
                  versionTag: 'm8-app-proxy-3d2a02e',
                  status: 'inactive',
                },
              ]
            : []),
          {
            versionId: 'gid://shopify/Version/1165513097217',
            versionTag: 'm8-read-orders-617057f',
            status: 'inactive',
          },
          ...versions,
        ]
      : versions;
  profileTest(
    'M8 scoped candidate requires its exact reviewed Active inventory and preserved module bytes',
    async () => {
      const time = Date.parse('2026-10-11T12:00:00.000Z');
      const f = await fixture({ time, inputQueries });
      try {
        const opening = await f.ports.management.open(async () => ({ durable: true }));
        const binding = await f.ports.readTenant();
        assert.deepEqual(await f.ports.readFunctions('synthetic', binding), f.functions);
        const input: ReleaseAppendInput = {
          recordId: f.config.recordId,
          operator: f.config.operator,
          activeObservation: {
            observedAt: new Date(time).toISOString(),
            versions: [
              { versionId: `gid://shopify/Version/${versionId}`, versionTag: profile, status: 'active' },
              ...prior(opening.versions).map((v) => ({ ...v, status: 'inactive' })),
            ],
          },
          moduleObservation: {
            ...opening.moduleObservation,
            versionId: versionId,
            versionTag: profile,
            observedAt: new Date(time).toISOString(),
            modules: structuredClone(modules),
          },
          readiness: {
            version: 'm5-admin-technical-readiness-v1',
            shop: binding.shop,
            tenantShopId: binding.tenantShopId,
            installationGeneration: binding.installationGeneration,
            shopId: binding.shopId,
            externalInstallationId: binding.externalInstallationId,
            functions: { observation: structuredClone(f.functions.observation) },
          },
        };
        assert.equal(qualifyReleaseAppendInput(input, time, profile).expected.appVersionRef, versionId);
        const otherQuery = structuredClone(input);
        otherQuery.readiness.functions.observation.validation.inputQuerySha256 = v3
          ? '5baff05ac4b1967bc7c9b461b7d6a8956344ddd8c9233708534e8814b34ebcc4'
          : renew
            ? 'a0cd5d7262514c134efc8e9ce964b25b877ce56fc10d0cba6bdd1af82f2dc8c5'
            : '5baff05ac4b1967bc7c9b461b7d6a8956344ddd8c9233708534e8814b34ebcc4';
        assert.throws(() => qualifyReleaseAppendInput(otherQuery, time, profile));
        const inactive = structuredClone(input);
        required(inactive.activeObservation.versions[0]).status = 'inactive';
        required(inactive.activeObservation.versions[1]).status = 'active';
        assert.throws(() => qualifyReleaseAppendInput(inactive, time, profile));
        const drift = structuredClone(input);
        const access = object(required(drift.moduleObservation.modules.find((m) => m.handle === 'app_access')).config);
        access.optional_scopes = [...array(access.optional_scopes), 'write_orders'];
        assert.throws(() => qualifyReleaseAppendInput(drift, time, profile));
        if (privacy) {
          const webhookDrift = structuredClone(input);
          object(
            required(webhookDrift.moduleObservation.modules.find((m) => m.type === 'webhook_subscription')).config,
          ).uri = 'https://foreign.invalid';
          assert.throws(() => qualifyReleaseAppendInput(webhookDrift, time, profile));
          const missingPrivacy = structuredClone(input);
          missingPrivacy.moduleObservation.modules = missingPrivacy.moduleObservation.modules.filter(
            (m) => m.handle !== 'privacy_compliance_webhooks',
          );
          assert.throws(() => qualifyReleaseAppendInput(missingPrivacy, time, profile));
        }
        const foreign = structuredClone(input);
        required(foreign.activeObservation.versions[1]).versionId = 'gid://shopify/Version/999';
        assert.throws(() => qualifyReleaseAppendInput(foreign, time, profile));
        if (theme) {
          const missingTheme = structuredClone(input);
          missingTheme.moduleObservation.modules = missingTheme.moduleObservation.modules.filter(
            (m) => m.type !== 'theme_app_extension',
          );
          assert.throws(() => qualifyReleaseAppendInput(missingTheme, time, profile));
          const changedTheme = structuredClone(input);
          required(
            changedTheme.moduleObservation.modules.find((m) => m.type === 'theme_app_extension'),
          ).registrationUuid = 'foreign';
          assert.throws(() => qualifyReleaseAppendInput(changedTheme, time, profile));
        }
        if (proxy) {
          const changedProxy = structuredClone(input);
          object(required(changedProxy.moduleObservation.modules.find((m) => m.handle === 'app_proxy')).config).url =
            'https://foreign.invalid';
          assert.throws(() => qualifyReleaseAppendInput(changedProxy, time, profile));
          const missingPrior = structuredClone(input);
          missingPrior.activeObservation.versions.splice(1, 1);
          assert.throws(() => qualifyReleaseAppendInput(missingPrior, time, profile));
          // Historical inventory is deliberately stale after a new inactive version.
          const staleHistorical = structuredClone(input);
          required(staleHistorical.activeObservation.versions[0]).status = 'inactive';
          required(staleHistorical.activeObservation.versions[1]).status = 'active';
          staleHistorical.moduleObservation = {
            ...staleHistorical.moduleObservation,
            versionId: '1165513097217',
            versionTag: 'm8-read-orders-617057f',
            modules: structuredClone(historicalM8Modules),
          };
          assert.throws(() => qualifyReleaseAppendInput(staleHistorical, time, 'm8-read-orders-617057f'));
        }
        assert.throws(() => qualifyReleaseAppendInput(input, time));
        assert.throws(() => qualifyReleaseAppendInput(input, time, 'arbitrary'));
      } finally {
        await f.close();
      }
    },
  );

  profileTest(
    'M8 collector verifies real-port selected inventory and order-read grants before its one append',
    async () => {
      for (const state of [
        'active',
        'without_optional_grant',
        'widened_grant',
        'inactive',
        'missing_grant',
        ...(proxy ? ['missing_proxy_grant'] : []),
        ...(lean ? ['missing_markets_grant'] : []),
      ]) {
        const time = Date.parse('2026-10-11T12:00:00.000Z');
        const f = await fixture({ time, recordId: randomUUID(), inputQueries });
        let appended = 0,
          authenticated = 0;
        const old = await f.ports.management.open(async () => ({ durable: true }));
        const versions = [
          {
            versionId: `gid://shopify/Version/${versionId}`,
            versionTag: profile,
            status: state === 'inactive' ? 'inactive' : 'active',
          },
          ...prior(old.versions).map((v) => ({ ...v, status: state === 'inactive' ? v.status : 'inactive' })),
        ];
        const sdk = {
          activeAppVersionRawResult: async () => ({
            app: {
              id: 'gid://shopify/App/429028933633',
              key: '1443cf6d03d39edae7c101a943c5c684',
              organizationId: 'gid://shopify/Organization/123',
              activeRelease: {
                version: {
                  id: `gid://shopify/Version/${versionId}`,
                  metadata: { versionTag: profile },
                  appModules: modules.map((m) => ({
                    uuid: m.registrationUuid,
                    userIdentifier: m.registrationId || m.registrationUuid,
                    handle: m.handle,
                    config: m.config,
                    target: m.target,
                    specification: m.specification,
                  })),
                },
              },
            },
          }),
          appVersions: async () => ({
            app: {
              id: 'gid://shopify/App/429028933633',
              appVersions: {
                nodes: versions,
                pageInfo: {
                  totalResults: versions.length,
                },
              },
            },
          }),
        };
        const stateHolder: {
          opening?: ManagementObservation;
          closing?: ManagementObservation;
          running?: Promise<void>;
        } = {};
        let releaseClose: () => void = () => {
          throw new Error('Close uninitialized');
        };
        let openingReady: () => void = () => {
          throw new Error('Open uninitialized');
        };
        let currentReserve: Reservation = async () => {
          throw new Error('Reserve uninitialized');
        };
        const opened = new Promise<void>((resolve) => {
          openingReady = resolve;
        });
        const closeSignal = new Promise<void>((resolve) => {
          releaseClose = resolve;
        });
        const originalInstallation = f.ports.readInstallation;
        f.ports.management = {
          authenticate: async () => {},
          open: async (reserve) => {
            currentReserve = reserve;
            stateHolder.running = runManagementReads({
              client: sdk,
              profileName: profile,
              reserve: (op) => currentReserve(op),
              send: async (kind, value) => {
                if (kind === 'OPEN') {
                  stateHolder.opening = value;
                  openingReady();
                } else stateHolder.closing = value;
              },
              waitClose: () => closeSignal,
              now: () => new Date(time).toISOString(),
            });
            await Promise.race([opened, stateHolder.running]);
            const value = required(stateHolder.opening);
            return { ...value, moduleObservation: required(value.moduleObservation) };
          },
          close: async (reserve) => {
            currentReserve = reserve;
            releaseClose();
            await stateHolder.running;
            const value = required(stateHolder.closing);
            return { ...value, observedAt: required(value.observedAt) };
          },
        };
        const acquire = f.ports.acquireToken;
        f.ports.acquireToken = async () => {
          authenticated++;
          return acquire();
        };
        f.ports.readInstallation = async (...args) => {
          const value = await originalInstallation(...args);
          return {
            ...value,
            grants:
              state === 'missing_grant'
                ? value.grants
                : state === 'missing_proxy_grant'
                  ? [...value.grants, 'read_orders']
                  : [
                      ...value.grants.filter(
                        (grant) => state !== 'without_optional_grant' || grant !== 'read_product_listings',
                      ),
                      'read_orders',
                      ...(proxy ? ['read_app_proxy', 'write_app_proxy'] : []),
                      ...(lean && state !== 'missing_markets_grant' ? ['read_markets'] : []),
                      ...(state === 'widened_grant' ? ['write_orders'] : []),
                    ],
          };
        };
        f.ports.append = async (input) => {
          qualifyReleaseAppendInput(input, time, profile);
          appended++;
          return {
            classification: 'TRUSTED_RELEASE_APPEND_ACK_RUNTIME_QUALIFIED',
            recordId: text(object(input).recordId),
            writeAttempted: true,
            writeAcknowledged: true,
          };
        };
        try {
          const result = await collectFreshTrustedRelease(f.config, f.ports, profile);
          assert.equal(
            result.classification,
            ['active', 'without_optional_grant'].includes(state)
              ? 'TRUSTED_RELEASE_COLLECT_APPEND_ACK'
              : 'TRUSTED_RELEASE_COLLECT_STOPPED',
          );
          assert.equal(appended, ['active', 'without_optional_grant'].includes(state) ? 1 : 0);
          if (state === 'inactive') assert.equal(authenticated, 0);
        } finally {
          releaseClose?.();
          await stateHolder.running?.catch(() => {});
          await f.close();
        }
      }
    },
  );

  profileTest(
    'selected M8 private Unix receiver accepts only its reviewed target and exact current generation',
    async () => {
      const directory = await mkdtemp(join(tmpdir(), 'm8-private-release-'));
      const socket = join(directory, 'collector.sock');
      const binding = {
        shopId: 'synthetic-tenant',
        installationGeneration: '1',
        appClientId: '1443cf6d03d39edae7c101a943c5c684',
        authorizationGeneration: '22222222-2222-4222-8222-222222222222',
        authorizationEpoch: 0,
        externalInstallationId: 'gid://shopify/AppInstallation/321',
      };
      let calls = 0;
      const server = createReleaseVerificationServer({
        profileName: profile,
        readBinding: async () => binding,
        records: { read: async () => null },
        collect: async (input) => {
          calls++;
          return {
            classification: 'TRUSTED_RELEASE_COLLECT_APPEND_ACK',
            appendAttempted: true,
            appendAcknowledged: true,
            ambiguousWrite: false,
            retryAuthorized: false,
            recordId: input.requestId,
          };
        },
      });
      await new Promise<void>((resolve) => server.listen(socket, resolve));
      const request = {
        requestId: randomUUID(),
        binding,
        expectedActiveAppVersionRef: versionId,
        deadlineMs: Date.now() + 60_000,
      };
      try {
        assert.equal((await createReleaseVerificationClient(socket, versionId).collect(request)).state, 'COMPLETE');
        await assert.rejects(
          createReleaseVerificationClient(socket).collect({ ...request, expectedActiveAppVersionRef: '1163229200385' }),
        );
        await assert.rejects(
          createReleaseVerificationClient(socket, versionId).collect({
            ...request,
            binding: { ...binding, authorizationEpoch: 1 },
          }),
        );
        assert.equal(calls, 1);
      } finally {
        await new Promise((resolve) => server.close(resolve));
        await rm(directory, { recursive: true, force: true });
      }
    },
  );
}

test('every profile names the Shopify app its versions belong to, the same app the web expects', () => {
  assert.deepEqual(SHOPIFY_APPS, RUNTIME_SHOPIFY_APPS);
  const names = releaseProfileNames();
  assert.ok(names.length > 50);
  for (const name of names) {
    const profile = releaseProfile(name);
    // Every reviewed profile so far is a production release.
    assert.deepEqual(profile.app, SHOPIFY_APPS.production, name);
    const runtime = resolveRuntimeReleaseProfile(name);
    assert.equal(runtime.activeVersionRef, profile.versionId, name);
    assert.deepEqual(runtime.app, profile.app, name);
  }
});

test('the verifier refuses to start for a deployment whose named app is not the profile app', () => {
  const profile = releaseProfile('native-qa-guidance-81434785');
  const production = {
    SHOPIFY_CLIENT_ID: SHOPIFY_APPS.production.appClientId,
    INSIGNIA_SHOPIFY_APP_ID: '429028933633',
  };
  assertProfileAppIdentity(profile, production);
  // The packaged verifier receives neither variable today; the profile alone names the app.
  assertProfileAppIdentity(profile, {});
  for (const env of [
    { ...production, SHOPIFY_CLIENT_ID: SHOPIFY_APPS.staging.appClientId },
    { ...production, INSIGNIA_SHOPIFY_APP_ID: SHOPIFY_APPS.staging.appId },
    { SHOPIFY_CLIENT_ID: SHOPIFY_APPS.staging.appClientId },
    { INSIGNIA_SHOPIFY_APP_ID: '' },
  ])
    assert.throws(() => assertProfileAppIdentity(profile, env), /release_profile_app_mismatch/);
});
