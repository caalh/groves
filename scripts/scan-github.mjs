#!/usr/bin/env node
// Scan GitHub for open-source nuclear tools that are NOT yet in the catalog.
//
//   npm run scan                      # defaults: >=15 stars, pushed in last 3 years
//   node scripts/scan-github.mjs --min-stars 30 --since 2024-01-01
//   node scripts/scan-github.mjs --json > candidates.json
//
// Uses the `gh` CLI (gh api search/repositories) so it rides your existing GitHub
// auth — no token handling here. Install: https://cli.github.com/
//
// Output is a triage list, NOT an auto-accept. A human decides what earns a row in
// tools.json. Topic search is noisy (medical/health "nuclear", JS "reactor", etc.);
// the printed descriptions are there so you can reject the off-topic ones fast.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// --- args ------------------------------------------------------------------
const argv = process.argv.slice(2);
const getFlag = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const asJson = argv.includes('--json');
const minStars = Number(getFlag('min-stars', '15'));
let since = getFlag('since', '');
if (!since) {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 3);
  since = d.toISOString().slice(0, 10);
}

// Search queries. Topics are the signal; free-text is a backstop. Keep these tight to
// reactor physics / neutronics so the medical-imaging "nuclear" noise stays down.
const QUERIES = [
  'topic:neutronics',
  'topic:monte-carlo topic:nuclear',
  'topic:reactor-physics',
  'topic:nuclear-data',
  'topic:openmc',
  'topic:nuclear-engineering',
  'topic:radiation-transport',
  'topic:depletion topic:nuclear',
  'topic:cross-sections topic:nuclear',
  '"neutron transport" in:name,description,readme',
  '"nuclear reactor" simulation in:name,description',
];

// SPDX ids we treat as open source. NOASSERTION / null / proprietary are dropped.
const OSS = new Set([
  'MIT', 'BSD-2-Clause', 'BSD-3-Clause', 'Apache-2.0', 'GPL-2.0', 'GPL-3.0',
  'LGPL-2.1', 'LGPL-3.0', 'MPL-2.0', 'ISC', 'Unlicense', 'CC0-1.0', 'EPL-2.0',
  'AGPL-3.0', 'Zlib', 'BSL-1.0',
]);

// --- catalog (to dedupe against) -------------------------------------------
const data = JSON.parse(fs.readFileSync(path.join(root, 'tools.json'), 'utf8'));
const known = new Set();
for (const t of data.tools) {
  const m = t.url.match(/github\.com\/([^/]+\/[^/#?]+)/i);
  if (m) known.add(m[1].toLowerCase().replace(/\.git$/, ''));
  known.add(t.name.toLowerCase());
}
// Optional manual skip list (forks, mirrors, off-topic repeat offenders).
const ignorePath = path.join(root, 'scan-ignore.json');
const ignore = fs.existsSync(ignorePath)
  ? new Set(JSON.parse(fs.readFileSync(ignorePath, 'utf8')).map((s) => s.toLowerCase()))
  : new Set();

// --- query gh --------------------------------------------------------------
function gh(args) {
  try {
    return execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 1 << 24 });
  } catch (e) {
    const msg = (e.stderr || e.message || '').toString();
    if (/not found|no installed|is not recognized/i.test(msg)) {
      console.error('error: the `gh` CLI is required. Install from https://cli.github.com/ and run `gh auth login`.');
    } else {
      console.error('gh error:', msg.trim());
    }
    process.exit(1);
  }
}

const found = new Map(); // full_name(lower) -> repo
for (const base of QUERIES) {
  const q = `${base} stars:>=${minStars} pushed:>=${since}`;
  const raw = gh([
    'api', '-X', 'GET', 'search/repositories',
    '-f', `q=${q}`, '-f', 'sort=stars', '-f', 'order=desc', '-f', 'per_page=50',
  ]);
  let items = [];
  try { items = JSON.parse(raw).items || []; } catch { items = []; }
  for (const r of items) {
    const key = r.full_name.toLowerCase();
    if (!found.has(key)) found.set(key, r);
  }
}

// --- filter ----------------------------------------------------------------
const candidates = [];
for (const r of found.values()) {
  const full = r.full_name.toLowerCase();
  const name = r.name.toLowerCase();
  if (known.has(full) || known.has(name) || ignore.has(full)) continue;
  if (r.archived) continue;
  const spdx = r.license && r.license.spdx_id;
  if (!spdx || spdx === 'NOASSERTION' || !OSS.has(spdx)) continue;
  candidates.push({
    name: r.name,
    full_name: r.full_name,
    stars: r.stargazers_count,
    license: spdx,
    language: r.language || '—',
    pushed: (r.pushed_at || '').slice(0, 10),
    url: r.html_url,
    description: (r.description || '').trim(),
  });
}
candidates.sort((a, b) => b.stars - a.stars);

// --- output ----------------------------------------------------------------
if (asJson) {
  process.stdout.write(JSON.stringify(candidates, null, 2) + '\n');
  process.exit(0);
}

console.log(`\nGROVES GitHub scan — ${candidates.length} candidate(s) not in the catalog`);
console.log(`filters: stars>=${minStars}, pushed>=${since}, open-source license, not archived\n`);
if (!candidates.length) {
  console.log('Nothing new cleared the filters. Try --min-stars 5 or an earlier --since date.');
  process.exit(0);
}
for (const c of candidates) {
  console.log(`★ ${String(c.stars).padStart(5)}  ${c.full_name}  [${c.license} · ${c.language} · pushed ${c.pushed}]`);
  console.log(`         ${c.url}`);
  if (c.description) console.log(`         ${c.description}`);
  console.log('');
}
console.log('Review each, then add the keepers to tools.json and run `npm run generate`.');
console.log('Add persistent off-topic repos to scan-ignore.json so they stop reappearing.');
