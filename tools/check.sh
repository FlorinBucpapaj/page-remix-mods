#!/usr/bin/env bash
# Validate every mod with the extension's own validator, rebuild index.json and
# mark the official starter pack. Used by CI. To run it yourself:
#   git clone https://github.com/FlorinBucpapaj/page-remix ../page-remix
#   (cd ../page-remix && npm ci --ignore-scripts)
#   VALIDATOR=../page-remix tools/check.sh
set -euo pipefail
root=$(pwd)
validator=$(cd "${VALIDATOR:?set VALIDATOR to a checkout of FlorinBucpapaj/page-remix}" && pwd)
(cd "$validator" && npx tsx scripts/validate-mods.ts "$root/mods" --index "$root/index.json") | tee validate.log
node tools/mark-official.mjs index.json
