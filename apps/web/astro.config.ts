import { fileURLToPath } from 'node:url';
import node from '@astrojs/node';
import preact from '@astrojs/preact';
import { defineConfig } from 'astro/config';

// Middleware mode only disables the adapter's autostart; src/server/entry.ts starts its standalone server and
// reports a failed bind, which the adapter's autostart would drop silently. Replacing `serverEntrypoint` through
// `setAdapter` is not a documented Astro API: verified against @astrojs/node 11.1.14 (pinned); re-check on any adapter
// upgrade. If it stopped applying, entry.mjs would exit without listening; the runtime/app-entry tests catch that.
const nodeAdapter = node({ mode: 'middleware' });
const serverEntrypoint = fileURLToPath(new URL('./src/server/entry.ts', import.meta.url));

// Public hosts the web app is served on behind Traefik. Since Astro 7.4 the Node adapter trusts the Host and
// X-Forwarded-* headers only for these; any other request gets `http://localhost:<port>` as its URL, which fails
// every admin mutation's same-origin check (`mutationOrigin`). Keep in sync with APP_URL of each deployment.
// The list is fixed at build time and the same image runs on staging and production, so it holds both hosts.
export const allowedDomains = [
  { hostname: 'app.insigniacustomizer.com', protocol: 'https' },
  { hostname: 'app-staging.insigniacustomizer.com', protocol: 'https' },
  { hostname: 'insignia-app.optidigi.nl', protocol: 'https' },
];

export default defineConfig({
  output: 'server',
  security: { allowedDomains },
  publicDir: '../../frontend/admin/public',
  adapter: {
    ...nodeAdapter,
    hooks: {
      ...nodeAdapter.hooks,
      'astro:config:done': (params) =>
        nodeAdapter.hooks['astro:config:done']?.({
          ...params,
          setAdapter: (adapter) => params.setAdapter({ ...adapter, serverEntrypoint }),
        }),
    },
  },
  integrations: [
    preact(),
    {
      name: 'insignia-polaris-hydration',
      hooks: {
        'astro:config:setup': ({ addClientDirective }) => {
          addClientDirective({
            name: 'polaris',
            entrypoint: fileURLToPath(new URL('../../frontend/admin/src/shared/polaris-hydration.ts', import.meta.url)),
          });
        },
      },
    },
  ],
  server: { host: '127.0.0.1' },
  // Keep compiled page scripts external so the strict script-src policy remains valid.
  vite: {
    build: { assetsInlineLimit: (filePath) => (filePath.endsWith('.js') ? false : undefined) },
    environments: {
      client: {
        // Only this client build opts into async catalogs. SSR and the standalone preview use the synchronous entry.
        resolve: { conditions: ['insignia-lazy-admin-locales', 'module', 'browser', 'development|production'] },
      },
    },
  },
});
