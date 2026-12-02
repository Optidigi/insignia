# insigniacustomizer.com

The public marketing site (English + Dutch, privacy and terms). Plain static files in `public/`,
served by nginx (`nginx.conf`, clean URLs).

- Edit the HTML/CSS in `public/` and merge to `main`.
- `.github/workflows/site-image.yml` builds `ghcr.io/optidigi/insignia-site` (tags `sha-<commit>`, `main`).
- The prod server runs it as app `insignia-site` (Optidigi/infra): staging at
  `staging.insigniacustomizer.com` follows `:main` automatically; prod follows `:stable`, which
  `.github/workflows/release-site.yml` moves to one commit's image (git tag `site-stable`).

Previously deployed straight to a Cloudflare Worker (`insignia-site`) without a repo; these files
were recovered from the live site on 2026-11-30.
