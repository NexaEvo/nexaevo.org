#!/usr/bin/env bash
# Publish the NexaEvo site from its git checkout to the nginx web root (April's server, 77.216.162.159).
# The site is static, so publishing is a pull and a copy.
set -euo pipefail
SRC=/root/NexaEvo/nexaevo.org
DST=/var/www/nexaevo.org
BRANCH=${1:-main}

git -C "$SRC" fetch -q origin
git -C "$SRC" checkout -q "$BRANCH"
git -C "$SRC" pull --ff-only -q origin "$BRANCH"
mkdir -p "$DST"
rsync -a --delete \
  --exclude '.git' --exclude '.hallmark' --exclude 'README.md' --exclude 'CNAME' --exclude 'deploy.sh' --exclude 'nginx/' \
  "$SRC"/ "$DST"/
echo "published $(git -C "$SRC" rev-parse --short HEAD) ($BRANCH) to $DST"
