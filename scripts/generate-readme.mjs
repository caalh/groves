#!/usr/bin/env node
// Regenerate README.md from tools.json. Run: npm run generate
// README.md is a build artifact — edit tools.json (and the header below), not the README.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'tools.json'), 'utf8'));

const { categories, tools } = data;
const byCat = new Map(categories.map((c) => [c.id, []]));
for (const t of tools) {
  if (!byCat.has(t.category)) throw new Error(`tool "${t.name}" has unknown category "${t.category}"`);
  byCat.get(t.category).push(t);
}
for (const list of byCat.values()) list.sort((a, b) => a.name.localeCompare(b.name));

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const esc = (s) => s.replace(/\|/g, '\\|');

const header = `# GROVES — Open-Source Nuclear Toolchain Catalog

[![tools](https://img.shields.io/badge/tools-${tools.length}-7dba8f)](./tools.json)
[![domains](https://img.shields.io/badge/domains-${categories.length}-6c8f7d)](./tools.json)
[![license: CC0](https://img.shields.io/badge/catalog-CC0--1.0-lightgrey)](./LICENSE)

A curated, link-only map of trusted **open-source** tools for reactor physics and
nuclear engineering — neutron/photon transport, nuclear data, depletion, multiphysics,
thermal-hydraulics, geometry, visualization, and uncertainty analysis.

GROVES **links out** to each project's own home. It hosts nothing, runs nothing, and
re-publishes no one's code. A browsable version lives at
**[reactormc.net/groves](https://reactormc.net/groves)**.

### What belongs here
- Genuinely **open-source** licenses (MIT, BSD, Apache, (L)GPL, …). Proprietary codes
  (MCNP, Serpent, PHITS, TRIPOLI) are deliberately absent — they are not open source.
- Projects with a real, verifiable repository. If a license cannot be verified it is
  listed as \`See repo\`.

### What this is not
A listing is **not an endorsement** and says nothing about correctness, validation, or
fitness for a given analysis. Verify everything against each project's own documentation.

> **Maintainers:** edit [\`tools.json\`](./tools.json), then run \`npm run generate\` to
> rebuild this file. Do not hand-edit below this line. See [CONTRIBUTING.md](./CONTRIBUTING.md).
`;

const toc = ['## Contents', ''];
for (const c of categories) {
  toc.push(`- [${c.label}](#${slug(c.label)}) (${byCat.get(c.id).length})`);
}
toc.push('');

const body = [];
for (const c of categories) {
  const list = byCat.get(c.id);
  if (!list.length) continue;
  body.push(`## ${c.label}`, '', `_${c.blurb}_`, '');
  body.push('| Tool | What it does | License | Language | Maintainer |');
  body.push('| --- | --- | --- | --- | --- |');
  for (const t of list) {
    body.push(
      `| [${esc(t.name)}](${t.url}) | ${esc(t.tagline)} | ${esc(t.license)} | ${esc(t.language)} | ${esc(t.org)} |`,
    );
  }
  body.push('');
}

const footer = `## Contributing

Found a tool that belongs here, or a detail that is wrong? See
[CONTRIBUTING.md](./CONTRIBUTING.md). The short version: edit \`tools.json\`, run
\`npm run generate\`, open a PR.

\`npm run scan\` queries GitHub for candidate projects (by topic, stars, license, and
recent activity) and prints the ones not already in the catalog — a starting point for
triage, not an auto-accept.

## Sources

Entries were cross-checked against each project's repository, the IAEA ONCORE
"Open-source Nuclear Codes for Reactor Analysis" list, and the 2024 IAEA report on
open-source modelling and simulation tools for reactor analysis.

---

<sub>Catalog data is CC0-1.0 — copy it, fork it, build on it. Generated from \`tools.json\`
by \`scripts/generate-readme.mjs\`.</sub>
`;

const out = [header, '', toc.join('\n'), body.join('\n'), footer].join('\n');
fs.writeFileSync(path.join(root, 'README.md'), out);
console.log(`README.md generated — ${tools.length} tools across ${categories.length} categories.`);
