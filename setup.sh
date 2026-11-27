#!/usr/bin/env bash
# RECOVPH one-command setup: install, build, prepare geography, then start.
#
#   ./setup.sh                 # http://localhost:3003
#   PORT=8080 ./setup.sh       # another port
#   RECOVPH_SKIP_GEO=1 ./setup.sh
#
# The script is safe to re-run: dependency installation follows the lockfile,
# the build output is replaced, and the PSGC import is skipped when the
# database already holds the official geographic records.

set -euo pipefail
cd "$(dirname "$0")"

log() { printf '\n[recovph] %s\n' "$*"; }

if ! command -v node >/dev/null 2>&1; then
  echo "[recovph] Node.js 22 or newer is required, but 'node' was not found." >&2
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "[recovph] npm is required, but it was not found." >&2
  exit 1
fi
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 22 ]; then
  echo "[recovph] Node.js 22 or newer is required (found $(node -v))." >&2
  exit 1
fi

if [ -f package-lock.json ]; then
  log "Installing dependencies from package-lock.json"
  npm ci --no-audit --no-fund
else
  log "Installing dependencies (no lockfile found)"
  npm install --no-audit --no-fund
fi

log "Building the web app"
npm run build

has_geo() {
  node -e 'import("./server/db.js").then(({ get }) => { try { process.exit((get("SELECT COUNT(*) AS c FROM geographic_barangays")?.c || 0) > 0 ? 0 : 1); } catch { process.exit(1); } }).catch(() => process.exit(1));' >/dev/null 2>&1
}

if [ "${RECOVPH_SKIP_GEO:-0}" = "1" ]; then
  log "Skipping the PSGC geography import (RECOVPH_SKIP_GEO=1)"
elif has_geo; then
  log "Official PSGC geography already imported"
else
  log "Importing the bundled official PSGC geography dataset"
  npm run geo:import
fi

PORT="${PORT:-3003}"
log "Starting RECOVPH on http://localhost:${PORT} (Ctrl+C to stop)"
exec npm start
