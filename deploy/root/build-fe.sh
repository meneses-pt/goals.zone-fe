#!/bin/bash
set -e

cd /var/www/goals.zone-fe
git reset --hard
git pull origin master

# Self-update this script from the repo; check it first so a syntax error
# never gets installed. install writes a new file, so the running copy is unaffected.
bash -n deploy/root/build-fe.sh || { echo "syntax error in deploy/root/build-fe.sh, not installing" >&2; exit 1; }
install -m 755 deploy/root/build-fe.sh /root/build-fe.sh

# Exactly what package-lock.json says, the same install the PR check uses.
npm ci --no-audit --no-fund

# Build next to the live site, then swap: nginx serves build/, which is never half-written.
# Assets from the last 7 days are carried over (timestamps kept, so they do age out), so a
# page loaded before the deploy can still fetch the hashed chunks it references.
rm -rf build.new build.old
npm run build -- --outDir build.new
if [ -d build/assets ]; then
    find build/assets -maxdepth 1 -type f -mtime -7 -exec cp -np {} build.new/assets/ \;
fi
if [ -d build ]; then
    mv build build.old
fi
mv build.new build
rm -rf build.old

nginx -t && systemctl reload nginx
