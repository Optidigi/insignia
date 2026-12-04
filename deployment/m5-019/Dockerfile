FROM node:26.13.0-bookworm-slim@sha256:add5c17c14752c54d2f3d519ec46a3815684d41c33f198bcb09fb998f7dcbf68

WORKDIR /srv/insignia
COPY --chown=node:node runtime/ ./
COPY --chmod=0555 tools/dbmate /usr/local/bin/dbmate
USER node
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
EXPOSE 3000
CMD ["node", "dist/server/entry.mjs"]
