/** Closed reviewed profiles. Selection changes expected observations, never grants
 * access or attests that the candidate is Active. No caller supplied baseline. */
import assert from 'node:assert/strict';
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
import behaviorCandidate from '../../deployment/m5-runtime/native-behavior-release-binding.json' with { type: 'json' };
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
import cartCandidate from '../../deployment/m5-runtime/native-cart-release-binding.json' with { type: 'json' };
import cartRepairModules from '../../deployment/m5-runtime/native-cart-repair-module-baseline.json' with {
  type: 'json',
};
import cartRepairBinding from '../../deployment/m5-runtime/native-cart-repair-release-binding.json' with {
  type: 'json',
};
import cartFixModules from '../../deployment/m5-runtime/native-cartfix-module-baseline.json' with { type: 'json' };
import cartFixBinding from '../../deployment/m5-runtime/native-cartfix-release-binding.json' with { type: 'json' };
import dependencyRefreshModules from '../../deployment/m5-runtime/native-dependency-refresh-module-baseline.json' with {
  type: 'json',
};
import dependencyRefreshBinding from '../../deployment/m5-runtime/native-dependency-refresh-release-binding.json' with {
  type: 'json',
};
import designerIntentModules from '../../deployment/m5-runtime/native-designer-intent-module-baseline.json' with {
  type: 'json',
};
import designerIntentBinding from '../../deployment/m5-runtime/native-designer-intent-release-binding.json' with {
  type: 'json',
};
import designerModules from '../../deployment/m5-runtime/native-designer-module-baseline.json' with { type: 'json' };
import designerBinding from '../../deployment/m5-runtime/native-designer-release-binding.json' with { type: 'json' };
import escapeOnceModules from '../../deployment/m5-runtime/native-escape-once-module-baseline.json' with {
  type: 'json',
};
import escapeOnceBinding from '../../deployment/m5-runtime/native-escape-once-release-binding.json' with {
  type: 'json',
};
import fixedModules from '../../deployment/m5-runtime/native-fixed-module-baseline.json' with { type: 'json' };
import fixedCandidate from '../../deployment/m5-runtime/native-fixed-release-binding.json' with { type: 'json' };
import historicalModules from '../../deployment/m5-runtime/native-function-module-baseline.json' with { type: 'json' };
import functionsRenewModules from '../../deployment/m5-runtime/native-functions-renew-module-baseline.json' with {
  type: 'json',
};
import functionsRenewBinding from '../../deployment/m5-runtime/native-functions-renew-release-binding.json' with {
  type: 'json',
};
import loadingModules from '../../deployment/m5-runtime/native-loading-module-baseline.json' with { type: 'json' };
import loadingCandidate from '../../deployment/m5-runtime/native-loading-release-binding.json' with { type: 'json' };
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
import parityCandidate from '../../deployment/m5-runtime/native-parity-release-binding.json' with { type: 'json' };
import performanceModules from '../../deployment/m5-runtime/native-performance-module-baseline.json' with {
  type: 'json',
};
import performanceCandidate from '../../deployment/m5-runtime/native-performance-release-binding.json' with {
  type: 'json',
};
import preReviewPerformanceModules from '../../deployment/m5-runtime/native-pre-review-performance-e73f2a69-module-baseline.json' with {
  type: 'json',
};
import preReviewPerformanceBinding from '../../deployment/m5-runtime/native-pre-review-performance-e73f2a69-release-binding.json' with {
  type: 'json',
};
import qaGuidanceModules from '../../deployment/m5-runtime/native-qa-guidance-81434785-module-baseline.json' with {
  type: 'json',
};
import qaGuidanceBinding from '../../deployment/m5-runtime/native-qa-guidance-81434785-release-binding.json' with {
  type: 'json',
};
import recoveryModules from '../../deployment/m5-runtime/native-recovery-module-baseline.json' with { type: 'json' };
import recoveryCandidate from '../../deployment/m5-runtime/native-recovery-release-binding.json' with { type: 'json' };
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
import reviewCartCandidate from '../../deployment/m5-runtime/native-review-cart-release-binding.json' with {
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
import reviewReadinessModules from '../../deployment/m5-runtime/native-review-readiness-849a38e1-module-baseline.json' with {
  type: 'json',
};
import reviewReadinessBinding from '../../deployment/m5-runtime/native-review-readiness-849a38e1-release-binding.json' with {
  type: 'json',
};
import scope60Modules from '../../deployment/m5-runtime/native-scope60-module-baseline.json' with { type: 'json' };
import scope60Binding from '../../deployment/m5-runtime/native-scope60-release-binding.json' with { type: 'json' };
import scopesModules from '../../deployment/m5-runtime/native-scopes-module-baseline.json' with { type: 'json' };
import scopesBinding from '../../deployment/m5-runtime/native-scopes-release-binding.json' with { type: 'json' };
import selectedOnlyModules from '../../deployment/m5-runtime/native-selected-fixed-module-baseline.json' with {
  type: 'json',
};
import selectedOnlyCandidate from '../../deployment/m5-runtime/native-selected-fixed-release-binding.json' with {
  type: 'json',
};
import sessionDraftsModules from '../../deployment/m5-runtime/native-session-drafts-module-baseline.json' with {
  type: 'json',
};
import sessionDraftsBinding from '../../deployment/m5-runtime/native-session-drafts-release-binding.json' with {
  type: 'json',
};
import speedModules from '../../deployment/m5-runtime/native-speed-module-baseline.json' with { type: 'json' };
import speedCandidate from '../../deployment/m5-runtime/native-speed-release-binding.json' with { type: 'json' };
import startupModules from '../../deployment/m5-runtime/native-startup-module-baseline.json' with { type: 'json' };
import startupCandidate from '../../deployment/m5-runtime/native-startup-release-binding.json' with { type: 'json' };
import stickyKeyboardModules from '../../deployment/m5-runtime/native-sticky-keyboard-module-baseline.json' with {
  type: 'json',
};
import stickyKeyboardBinding from '../../deployment/m5-runtime/native-sticky-keyboard-release-binding.json' with {
  type: 'json',
};
import nativeThemeModules from '../../deployment/m5-runtime/native-theme-module-baseline.json' with { type: 'json' };
import nativeThemeCandidate from '../../deployment/m5-runtime/native-theme-release-binding.json' with { type: 'json' };
import uiFixModules from '../../deployment/m5-runtime/native-uifix-module-baseline.json' with { type: 'json' };
import uiFixBinding from '../../deployment/m5-runtime/native-uifix-release-binding.json' with { type: 'json' };
import unsupportedRepairModules from '../../deployment/m5-runtime/native-unsupported-repair-module-baseline.json' with {
  type: 'json',
};
import unsupportedRepairBinding from '../../deployment/m5-runtime/native-unsupported-repair-release-binding.json' with {
  type: 'json',
};
import refreshModules from '../../deployment/m5-runtime/selected-refresh-module-baseline.json' with { type: 'json' };
import refreshCandidate from '../../deployment/m5-runtime/selected-refresh-release-binding.json' with { type: 'json' };
import selectedModules from '../../deployment/m5-runtime/selected-ui-module-baseline.json' with { type: 'json' };
import selectedCandidate from '../../deployment/m5-runtime/selected-ui-release-binding.json' with { type: 'json' };
import proxyModules from '../../deployment/m8-journey/app-proxy-module-baseline.json' with { type: 'json' };
import proxyCandidate from '../../deployment/m8-journey/app-proxy-release-binding.json' with { type: 'json' };
import cookieThemeModules from '../../deployment/m8-journey/cookie-theme-module-baseline.json' with { type: 'json' };
import cookieThemeCandidate from '../../deployment/m8-journey/cookie-theme-release-binding.json' with { type: 'json' };
import leanMarketsModules from '../../deployment/m8-journey/lean-markets-module-baseline.json' with { type: 'json' };
import leanMarketsCandidate from '../../deployment/m8-journey/lean-markets-release-binding.json' with { type: 'json' };
import privacyModules from '../../deployment/m8-journey/lean-privacy-module-baseline.json' with { type: 'json' };
import privacyCandidate from '../../deployment/m8-journey/lean-privacy-release-binding.json' with { type: 'json' };
import previewThemeModules from '../../deployment/m8-journey/preview-theme-module-baseline.json' with { type: 'json' };
import previewThemeCandidate from '../../deployment/m8-journey/preview-theme-release-binding.json' with {
  type: 'json',
};
import candidate from '../../deployment/m8-journey/release-binding.json' with { type: 'json' };
import candidateModules from '../../deployment/m8-journey/release-module-baseline.json' with { type: 'json' };
import themeModules from '../../deployment/m8-journey/theme-module-baseline.json' with { type: 'json' };
import themeCandidate from '../../deployment/m8-journey/theme-release-binding.json' with { type: 'json' };

const grants = [
  'write_products',
  'read_products',
  'read_publications',
  'read_product_listings',
  'read_cart_transforms',
  'read_validations',
  'write_cart_transforms',
  'write_validations',
];
/** Function artifacts each profile's Active version runs. Profiles before the
 * functions-renew transition preserve the original 9b94149 build. */
const originalFunctions = {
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
/** Built from merge 8fffc9de (Function sources identical to PR293 merge c19069bc)
 * with scripts/functions/build-wasm.mts; owner authorized the byte change. */
const renewedFunctions = {
  sourceCommit: '8fffc9debc2bad4914aaa22dca82d8fdf272de5d',
  transform: {
    inputQuerySha256: '8d93a08697dd56e4aa3f857c3509e4d828a5f4195cb2e8cd878749c3e5729053',
    wasmSha256: 'f5979b61ba46c9ca315324500b1bedf806949ebf8fb8979494e0bdaf68e392f6',
  },
  validation: {
    inputQuerySha256: '5baff05ac4b1967bc7c9b461b7d6a8956344ddd8c9233708534e8814b34ebcc4',
    wasmSha256: '4a3e7495245e8716b976ff3c3816c4e144114883edd317afc38fdf84b369f9ec',
  },
};
/** Built from merge aa3b6166 (cart-line v3 Functions and input queries) with
 * scripts/functions/build-wasm.mts; CI foundation 42932707400 built identical bytes.
 * Owner authorized the byte/behavior change and the single v3 cutover. */
const cartLineV3Functions = {
  sourceCommit: 'aa3b6166eb2b4679f27e1b7f128d914137ba8412',
  transform: {
    inputQuerySha256: '02ab5bcee805fba94dff9309a2e55cb1998651ca42fdba8564872ba891fd16ac',
    wasmSha256: '5c8708b578383d54f78b79534a3141515296f7b3864bce9852af0c678dbed677',
  },
  validation: {
    inputQuerySha256: '5867e61f07dbb4d6417df401b5ffbc47f0175eca1d00f7792621150713b18d7e',
    wasmSha256: '6c362b36a5cf3eba77dcf9accc64bf0ae3225d77c97dd01bcc9d3e0e1ea83de4',
  },
};
/** Both Function binaries are from the reviewed dependency refresh and foundation run 45805199245. */
const dependencyRefreshFunctions = {
  sourceCommit: '4991bcf9043764aabf28b0c040d5b71609c7a8c0',
  transform: {
    inputQuerySha256: '02ab5bcee805fba94dff9309a2e55cb1998651ca42fdba8564872ba891fd16ac',
    wasmSha256: '98f240a894be1860c8491f01c1004d673ebf7ddda52c86ecb8ca716834680b1a',
  },
  validation: {
    inputQuerySha256: '5867e61f07dbb4d6417df401b5ffbc47f0175eca1d00f7792621150713b18d7e',
    wasmSha256: '9eaf1dcb9004f484ae791ba99d0edbff27d9fe4991ee919fcffd7c716d9c7732',
  },
};
/** The Shopify app each profile's versions belong to; same values as SHOPIFY_APPS in
 * packages/shopify/src/runtime-release-profile.ts (profiles.test.mts keeps them equal). */
export const SHOPIFY_APPS = {
  production: { appId: '429028933633', appClientId: '1443cf6d03d39edae7c101a943c5c684' },
  staging: { appId: '454004244481', appClientId: '10e4569ab23b399437095bed15d68842' },
} as const;
const PRODUCTION_APP = SHOPIFY_APPS.production;
/** Every reviewed Function build a profile can name; the staging readback matches observed
 * input queries against these. */
export const FUNCTION_BUILDS = { originalFunctions, renewedFunctions, cartLineV3Functions, dependencyRefreshFunctions };
const oldIds = [
  '1163229200385',
  '1162611916801',
  '1158986629121',
  '1158837927937',
  '1153019904001',
  '1152880803841',
  '1146748534785',
] as const;

const profiles = {
  'native-qa-guidance-81434785': {
    versionId: qaGuidanceBinding.versionId,
    versionTag: qaGuidanceBinding.versionTag,
    versionIds: qaGuidanceBinding.versionIds,
    moduleHash: qaGuidanceBinding.moduleHash,
    modules: qaGuidanceModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: dependencyRefreshFunctions,
    app: PRODUCTION_APP,
  },
  'native-pre-review-performance-e73f2a69': {
    versionId: preReviewPerformanceBinding.versionId,
    versionTag: preReviewPerformanceBinding.versionTag,
    versionIds: preReviewPerformanceBinding.versionIds,
    moduleHash: preReviewPerformanceBinding.moduleHash,
    modules: preReviewPerformanceModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: dependencyRefreshFunctions,
    app: PRODUCTION_APP,
  },
  'native-review-readiness-849a38e1': {
    versionId: reviewReadinessBinding.versionId,
    versionTag: reviewReadinessBinding.versionTag,
    versionIds: reviewReadinessBinding.versionIds,
    moduleHash: reviewReadinessBinding.moduleHash,
    modules: reviewReadinessModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: dependencyRefreshFunctions,
    app: PRODUCTION_APP,
  },
  'native-dependency-refresh-4991bcf9': {
    versionId: dependencyRefreshBinding.versionId,
    versionTag: dependencyRefreshBinding.versionTag,
    versionIds: dependencyRefreshBinding.versionIds,
    moduleHash: dependencyRefreshBinding.moduleHash,
    modules: dependencyRefreshModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: dependencyRefreshFunctions,
    app: PRODUCTION_APP,
  },
  'native-designer-intent-8e69c5ef': {
    versionId: designerIntentBinding.versionId,
    versionTag: designerIntentBinding.versionTag,
    versionIds: designerIntentBinding.versionIds,
    moduleHash: designerIntentBinding.moduleHash,
    modules: designerIntentModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-escape-once-bcb6cd16': {
    versionId: escapeOnceBinding.versionId,
    versionTag: escapeOnceBinding.versionTag,
    versionIds: escapeOnceBinding.versionIds,
    moduleHash: escapeOnceBinding.moduleHash,
    modules: escapeOnceModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-cart-repair-2ed66ade': {
    versionId: unsupportedRepairBinding.versionId,
    versionTag: unsupportedRepairBinding.versionTag,
    versionIds: unsupportedRepairBinding.versionIds,
    moduleHash: unsupportedRepairBinding.moduleHash,
    modules: unsupportedRepairModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-sticky-keyboard-1127c3e2': {
    versionId: stickyKeyboardBinding.versionId,
    versionTag: stickyKeyboardBinding.versionTag,
    versionIds: stickyKeyboardBinding.versionIds,
    moduleHash: stickyKeyboardBinding.moduleHash,
    modules: stickyKeyboardModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-market-dialog-fdd262ea': {
    versionId: marketDialogBinding.versionId,
    versionTag: marketDialogBinding.versionTag,
    versionIds: marketDialogBinding.versionIds,
    moduleHash: marketDialogBinding.moduleHash,
    modules: marketDialogModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-network-access-f57facc8': {
    versionId: networkAccessBinding.versionId,
    versionTag: networkAccessBinding.versionTag,
    versionIds: networkAccessBinding.versionIds,
    moduleHash: networkAccessBinding.moduleHash,
    modules: networkAccessModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-review-market-6967baed': {
    versionId: reviewMarketBinding.versionId,
    versionTag: reviewMarketBinding.versionTag,
    versionIds: reviewMarketBinding.versionIds,
    moduleHash: reviewMarketBinding.moduleHash,
    modules: reviewMarketModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same 14 modules as noallorders, created by CLI so the theme files are uploaded (the Dashboard version lacked them).
  'native-scope60-9b677033': {
    versionId: scope60Binding.versionId,
    versionTag: scope60Binding.versionTag,
    versionIds: scope60Binding.versionIds,
    moduleHash: scope60Binding.moduleHash,
    modules: scope60Modules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same theme, Functions and every non-access module as batch; read_all_orders leaves the required scopes (App Store 3.2.1).
  'native-noallorders-fc8f9e08': {
    versionId: noAllOrdersBinding.versionId,
    versionTag: noAllOrdersBinding.versionTag,
    versionIds: noAllOrdersBinding.versionIds,
    moduleHash: noAllOrdersBinding.moduleHash,
    modules: noAllOrdersModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions (incl. merchant-facing titles), non-theme modules, blocks, snippets and locales as names; theme assets change (PR 574).
  'native-batch-9b677033': {
    versionId: batchBinding.versionId,
    versionTag: batchBinding.versionTag,
    versionIds: batchBinding.versionIds,
    moduleHash: batchBinding.moduleHash,
    modules: batchModules,
    grants: [...grants, 'read_orders', 'read_all_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Function wasm, queries, targets, non-theme modules, blocks, snippets and locales as reinstall; theme assets change and both
  // Function modules carry merchant-facing title/description (PR 566).
  'native-names-b8616d2a': {
    versionId: namesBinding.versionId,
    versionTag: namesBinding.versionTag,
    versionIds: namesBinding.versionIds,
    moduleHash: namesBinding.moduleHash,
    modules: namesModules,
    grants: [...grants, 'read_orders', 'read_all_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions, non-theme modules, blocks and snippets as cartfix; theme assets change (PR 553).
  'native-reinstall-eb2ce476': {
    versionId: reinstallBinding.versionId,
    versionTag: reinstallBinding.versionTag,
    versionIds: reinstallBinding.versionIds,
    moduleHash: reinstallBinding.moduleHash,
    modules: reinstallModules,
    grants: [...grants, 'read_orders', 'read_all_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions, non-theme modules, blocks and locales as uifix; only theme assets change (PR 546).
  'native-cartfix-3075eac9': {
    versionId: cartFixBinding.versionId,
    versionTag: cartFixBinding.versionTag,
    versionIds: cartFixBinding.versionIds,
    moduleHash: cartFixBinding.moduleHash,
    modules: cartFixModules,
    grants: [...grants, 'read_orders', 'read_all_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions and non-theme modules as allorders; theme assets, cart-repair block and locales change (PR 542).
  'native-uifix-565679f7': {
    versionId: uiFixBinding.versionId,
    versionTag: uiFixBinding.versionTag,
    versionIds: uiFixBinding.versionIds,
    moduleHash: uiFixBinding.moduleHash,
    modules: uiFixModules,
    grants: [...grants, 'read_orders', 'read_all_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same theme, Functions and modules as scopes; only read_all_orders joins the required app_access scopes.
  'native-allorders-c0bb261a': {
    versionId: allOrdersBinding.versionId,
    versionTag: allOrdersBinding.versionTag,
    versionIds: allOrdersBinding.versionIds,
    moduleHash: allOrdersBinding.moduleHash,
    modules: allOrdersModules,
    grants: [...grants, 'read_orders', 'read_all_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same theme and Functions as designer; only the app_access scopes change (spec §6.1 baseline required).
  'native-scopes-e896db0a': {
    versionId: scopesBinding.versionId,
    versionTag: scopesBinding.versionTag,
    versionIds: scopesBinding.versionIds,
    moduleHash: scopesBinding.moduleHash,
    modules: scopesModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions as cart-line v3 and every non-theme module of merchant-batch; only theme assets change.
  'native-designer-d2002a28': {
    versionId: designerBinding.versionId,
    versionTag: designerBinding.versionTag,
    versionIds: designerBinding.versionIds,
    moduleHash: designerBinding.moduleHash,
    modules: designerModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions as cart-line v3 and every non-theme module of a11y-quantity; only theme assets change.
  'native-merchant-batch-a03b41ba': {
    versionId: merchantBatchBinding.versionId,
    versionTag: merchantBatchBinding.versionTag,
    versionIds: merchantBatchBinding.versionIds,
    moduleHash: merchantBatchBinding.moduleHash,
    modules: merchantBatchModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions as cart-line v3 and every non-theme module of session-drafts; only theme assets change.
  'native-a11y-quantity-9b5dbdee': {
    versionId: a11yQuantityBinding.versionId,
    versionTag: a11yQuantityBinding.versionTag,
    versionIds: a11yQuantityBinding.versionIds,
    moduleHash: a11yQuantityBinding.moduleHash,
    modules: a11yQuantityModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions as cart-line v3 and every non-theme module of repair-messages; only theme assets and the German locale change.
  'native-session-drafts-c78a8179': {
    versionId: sessionDraftsBinding.versionId,
    versionTag: sessionDraftsBinding.versionTag,
    versionIds: sessionDraftsBinding.versionIds,
    moduleHash: sessionDraftsBinding.moduleHash,
    modules: sessionDraftsModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions as cart-line v3 and every non-theme module of buyer-fixes; only theme assets change.
  'native-repair-messages-bf512171': {
    versionId: repairMessagesBinding.versionId,
    versionTag: repairMessagesBinding.versionTag,
    versionIds: repairMessagesBinding.versionIds,
    moduleHash: repairMessagesBinding.moduleHash,
    modules: repairMessagesModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions as cart-line v3 and every non-theme module of canonical-host; only theme assets change.
  'native-buyer-fixes-fb436e16': {
    versionId: buyerFixesBinding.versionId,
    versionTag: buyerFixesBinding.versionTag,
    versionIds: buyerFixesBinding.versionIds,
    moduleHash: buyerFixesBinding.moduleHash,
    modules: buyerFixesModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  // Same Functions and theme as cart-line v3; only app URLs move to app.insigniacustomizer.com.
  'native-canonical-host-aa3b6166': {
    versionId: canonicalHostBinding.versionId,
    versionTag: canonicalHostBinding.versionTag,
    versionIds: canonicalHostBinding.versionIds,
    moduleHash: canonicalHostBinding.moduleHash,
    modules: canonicalHostModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-cart-line-v3-aa3b6166': {
    versionId: cartLineV3Binding.versionId,
    versionTag: cartLineV3Binding.versionTag,
    versionIds: cartLineV3Binding.versionIds,
    moduleHash: cartLineV3Binding.moduleHash,
    modules: cartLineV3Modules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: cartLineV3Functions,
    app: PRODUCTION_APP,
  },
  'native-functions-renew-8fffc9de': {
    versionId: functionsRenewBinding.versionId,
    versionTag: functionsRenewBinding.versionTag,
    versionIds: functionsRenewBinding.versionIds,
    moduleHash: functionsRenewBinding.moduleHash,
    modules: functionsRenewModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: renewedFunctions,
    app: PRODUCTION_APP,
  },
  'native-cart-repair-eb386d22': {
    versionId: cartRepairBinding.versionId,
    versionTag: cartRepairBinding.versionTag,
    versionIds: cartRepairBinding.versionIds,
    moduleHash: cartRepairBinding.moduleHash,
    modules: cartRepairModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-canonical-313b12ad': {
    versionId: canonicalBinding.versionId,
    versionTag: canonicalBinding.versionTag,
    versionIds: canonicalBinding.versionIds,
    moduleHash: canonicalBinding.moduleHash,
    modules: canonicalModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-review-nav-8a7ee446': {
    versionId: reviewNavBinding.versionId,
    versionTag: reviewNavBinding.versionTag,
    versionIds: reviewNavBinding.versionIds,
    moduleHash: reviewNavBinding.moduleHash,
    modules: reviewNavModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-loading-defd05b0': {
    versionId: loadingCandidate.versionId,
    versionTag: loadingCandidate.versionTag,
    versionIds: loadingCandidate.versionIds,
    moduleHash: loadingCandidate.moduleHash,
    modules: loadingModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-review-cart-1f4595f': {
    versionId: reviewCartCandidate.versionId,
    versionTag: reviewCartCandidate.versionTag,
    versionIds: reviewCartCandidate.versionIds,
    moduleHash: reviewCartCandidate.moduleHash,
    modules: reviewCartModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-startup-771bb8f': {
    versionId: startupCandidate.versionId,
    versionTag: startupCandidate.versionTag,
    versionIds: startupCandidate.versionIds,
    moduleHash: startupCandidate.moduleHash,
    modules: startupModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-recovery-e2c3dc5': {
    versionId: recoveryCandidate.versionId,
    versionTag: recoveryCandidate.versionTag,
    versionIds: recoveryCandidate.versionIds,
    moduleHash: recoveryCandidate.moduleHash,
    modules: recoveryModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-speed-e52be93': {
    versionId: speedCandidate.versionId,
    versionTag: speedCandidate.versionTag,
    versionIds: speedCandidate.versionIds,
    moduleHash: speedCandidate.moduleHash,
    modules: speedModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-performance-b2729a6': {
    versionId: performanceCandidate.versionId,
    versionTag: performanceCandidate.versionTag,
    versionIds: performanceCandidate.versionIds,
    moduleHash: performanceCandidate.moduleHash,
    modules: performanceModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-parity-466a687': {
    versionId: parityCandidate.versionId,
    versionTag: parityCandidate.versionTag,
    versionIds: parityCandidate.versionIds,
    moduleHash: parityCandidate.moduleHash,
    modules: parityModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-behavior-6b6c15e': {
    versionId: behaviorCandidate.versionId,
    versionTag: behaviorCandidate.versionTag,
    versionIds: behaviorCandidate.versionIds,
    moduleHash: behaviorCandidate.moduleHash,
    modules: behaviorModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-selected-fixed-81830c6': {
    versionId: selectedOnlyCandidate.versionId,
    versionTag: selectedOnlyCandidate.versionTag,
    versionIds: selectedOnlyCandidate.versionIds,
    moduleHash: selectedOnlyCandidate.moduleHash,
    modules: selectedOnlyModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-cart-fd9cc61': {
    versionId: cartCandidate.versionId,
    versionTag: cartCandidate.versionTag,
    versionIds: cartCandidate.versionIds,
    moduleHash: cartCandidate.moduleHash,
    modules: cartModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-fixed-5c04fa8': {
    versionId: fixedCandidate.versionId,
    versionTag: fixedCandidate.versionTag,
    versionIds: fixedCandidate.versionIds,
    moduleHash: fixedCandidate.moduleHash,
    modules: fixedModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'native-theme-ced0143': {
    versionId: nativeThemeCandidate.versionId,
    versionTag: nativeThemeCandidate.versionTag,
    versionIds: nativeThemeCandidate.versionIds,
    moduleHash: nativeThemeCandidate.moduleHash,
    modules: nativeThemeModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'selected-ui-aab4a4b': {
    versionId: refreshCandidate.versionId,
    versionTag: refreshCandidate.versionTag,
    versionIds: refreshCandidate.versionIds,
    moduleHash: refreshCandidate.moduleHash,
    modules: refreshModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'selected-ui-f48efa2': {
    versionId: selectedCandidate.versionId,
    versionTag: selectedCandidate.versionTag,
    versionIds: selectedCandidate.versionIds,
    moduleHash: selectedCandidate.moduleHash,
    modules: selectedModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'lean-privacy-theme-23fd116': {
    versionId: privacyCandidate.versionId,
    versionTag: privacyCandidate.versionTag,
    versionIds: privacyCandidate.versionIds,
    moduleHash: privacyCandidate.moduleHash,
    modules: privacyModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'lean-markets-7b17cd9': {
    versionId: leanMarketsCandidate.versionId,
    versionTag: leanMarketsCandidate.versionTag,
    versionIds: leanMarketsCandidate.versionIds,
    moduleHash: leanMarketsCandidate.moduleHash,
    modules: leanMarketsModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy', 'read_markets'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'm5-functions-9c2e56b42fbf': {
    versionId: oldIds[0],
    versionTag: 'm5-functions-9c2e56b42fbf',
    versionIds: oldIds,
    moduleHash: 'b04436bda3faad667ee70d00991572ae60949f5acd2cf0fef6b6075dac8f66d7',
    modules: historicalModules,
    grants,
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'm8-read-orders-617057f': {
    versionId: candidate.versionId,
    versionTag: candidate.versionTag,
    versionIds: candidate.versionIds,
    moduleHash: candidate.moduleHash,
    modules: candidateModules,
    grants: [...grants, 'read_orders'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'm8-preview-28443bd': {
    versionId: previewThemeCandidate.versionId,
    versionTag: previewThemeCandidate.versionTag,
    versionIds: previewThemeCandidate.versionIds,
    moduleHash: previewThemeCandidate.moduleHash,
    modules: previewThemeModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'm8-cookie-91b35ab': {
    versionId: cookieThemeCandidate.versionId,
    versionTag: cookieThemeCandidate.versionTag,
    versionIds: cookieThemeCandidate.versionIds,
    moduleHash: cookieThemeCandidate.moduleHash,
    modules: cookieThemeModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'm8-theme-c8d8713': {
    versionId: themeCandidate.versionId,
    versionTag: themeCandidate.versionTag,
    versionIds: themeCandidate.versionIds,
    moduleHash: themeCandidate.moduleHash,
    modules: themeModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
  'm8-app-proxy-3d2a02e': {
    versionId: proxyCandidate.versionId,
    versionTag: proxyCandidate.versionTag,
    versionIds: proxyCandidate.versionIds,
    moduleHash: proxyCandidate.moduleHash,
    modules: proxyModules,
    grants: [...grants, 'read_orders', 'read_app_proxy', 'write_app_proxy'],
    functions: originalFunctions,
    app: PRODUCTION_APP,
  },
};
function required<T>(value: T | undefined): T {
  assert(value !== undefined);
  return value;
}
function freeze<T>(value: T): T {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}
freeze(profiles);
function isProfileName(value: unknown): value is keyof typeof profiles {
  return typeof value === 'string' && Object.hasOwn(profiles, value);
}
export function releaseProfile(name: unknown = 'm5-functions-9c2e56b42fbf') {
  assert.ok(isProfileName(name), 'reviewed_release_profile_required');
  return required(profiles[name]);
}
export type ReleaseProfile = ReturnType<typeof releaseProfile>;
export const releaseProfileNames = () => Object.keys(profiles);
/** Startup check: when the deployment names its Shopify app (`SHOPIFY_CLIENT_ID`,
 * `INSIGNIA_SHOPIFY_APP_ID`), it must be the app the selected profile's versions belong to. The
 * verifier itself takes the app only from the profile. */
export function assertProfileAppIdentity(profile: ReleaseProfile, env: Record<string, string | undefined>) {
  for (const [name, expected] of [
    ['SHOPIFY_CLIENT_ID', profile.app.appClientId],
    ['INSIGNIA_SHOPIFY_APP_ID', profile.app.appId],
  ] as const)
    assert.ok(env[name] === undefined || env[name] === expected, 'release_profile_app_mismatch');
}
