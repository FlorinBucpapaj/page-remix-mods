// Adds "official": true|false to every entry of index.json, from official.json,
// and checks that each file is named after its mod's id. Run after the
// validator has rebuilt index.json:
//   node tools/mark-official.mjs index.json
import fs from 'node:fs';
import path from 'node:path';

const indexFile = process.argv[2] ?? 'index.json';
const index = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
const official = new Set(JSON.parse(fs.readFileSync('official.json', 'utf8')).ids);
let bad = 0;
index.mods = index.mods.map((m) => {
  if (m.file !== `mods/${m.id}.sitemod.json`) {
    console.log(`::error file=${m.file}::the file name must be mods/${m.id}.sitemod.json (the mod's id)`);
    bad++;
  }
  return { ...m, official: official.has(m.id) };
});
for (const id of official) {
  if (!index.mods.some((m) => m.id === id)) console.log(`note: official mod "${id}" is not in mods/`);
}
index.mods.sort((a, b) => Number(b.official) - Number(a.official) || a.id.localeCompare(b.id));
fs.writeFileSync(indexFile, `${JSON.stringify(index, null, 2)}\n`);
console.log(`marked ${index.mods.filter((m) => m.official).length} official of ${index.mods.length} in ${path.basename(indexFile)}`);
process.exitCode = bad ? 1 : 0;
