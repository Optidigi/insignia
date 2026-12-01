#!/usr/bin/env bash
# #466 part A: the owner-run publication hold command now lives in Optidigi/infra, on the infra layout
# (project insignia-<env>, /srv/stacks, /srv/secrets, /srv/data). On the production host, as root:
#   /srv/stacks/bin/insignia-publication-hold prod inspect --shop <shopId> --config <configId>
#   /srv/stacks/bin/insignia-publication-hold prod restore --shop <shopId> --config <configId> --operation <id> --inspect-digest <digest> --command-key <key> --confirm
#   /srv/stacks/bin/insignia-publication-hold prod resolve --shop <shopId> --config <configId> --operation <id> --command-key <key> --confirm
# Runbook: deployment/m5-runtime/README.md (#466 part A). This file runs nothing.
echo 'publication-hold.sh moved: run /srv/stacks/bin/insignia-publication-hold <env> <inspect|restore|resolve> ... as root on the host (Optidigi/infra).' >&2
exit 2
