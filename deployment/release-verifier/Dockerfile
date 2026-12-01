# Public base identity matches existing reviewed ordinary worker packaging.
FROM node:26.13.1-bookworm-slim@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9
WORKDIR /srv/insignia/verifier
RUN chown node:node /srv/insignia/verifier && chmod 0700 /srv/insignia/verifier
COPY --chown=node:node verifier-package/ ./
USER node
ENV NODE_ENV=production
ENTRYPOINT ["/srv/insignia/verifier/bin/node", "/srv/insignia/verifier/deployment/release-verifier/bootstrap.mts"]
CMD []
