# Contributing to GROVES

GROVES is a curated, **link-only** catalog of open-source nuclear engineering tools.
It hosts no code and mirrors no projects — every entry points at the project's own home.

## Add or fix a tool

1. Edit [`tools.json`](./tools.json) — it is the single source of truth.
2. Run `npm run generate` to rebuild `README.md` (do not hand-edit the README).
3. Open a pull request.

Each tool is one object:

```json
{
  "name": "OpenMC",
  "category": "transport",
  "tagline": "One sentence on what it actually does — plain, no marketing.",
  "license": "MIT",
  "language": "C++ / Python",
  "org": "OpenMC community (started at MIT)",
  "url": "https://github.com/openmc-dev/openmc",
  "maturity": "established"
}
```

- `category` must be one of the ids in the `categories` array (`transport`, `data`,
  `depletion`, `multiphysics`, `thermal`, `geometry`, `viz`, `tooling`, `uq`).
- `maturity` is one of `established`, `active`, `emerging`.
- `license` is the real SPDX id from the repo. If you cannot verify it, use `See repo` —
  do not guess.

## What belongs here

- **Open source only.** A verifiable OSI-style license (MIT, BSD, Apache, (L)GPL, MPL, …).
  Proprietary codes — MCNP, Serpent, PHITS, TRIPOLI — do **not** belong here. They are not
  open source, regardless of how widely used they are.
- **Real and reachable.** A working repository or project page.
- **Relevant** to reactor physics / nuclear engineering: transport, nuclear data,
  depletion and fuel cycle, multiphysics, thermal-hydraulics, geometry/meshing,
  visualization, deck tooling, or uncertainty/optimization/PRA.

A listing is **not an endorsement** and makes no claim about correctness or validation.
Keep taglines factual and drop adjectives.

## Finding candidates

`npm run scan` queries GitHub (via the `gh` CLI) for projects by topic, star count,
license, and recent activity, and prints the ones not already in `tools.json`:

```bash
npm run scan                       # >=15 stars, pushed in the last 3 years
node scripts/scan-github.mjs --min-stars 5 --since 2022-01-01
node scripts/scan-github.mjs --json > candidates.json
```

It is a triage aid, not an auto-accept — a human reviews each hit. Persistent off-topic
repos can be parked in `scan-ignore.json` (a JSON array of `"owner/repo"` strings) so they
stop reappearing.

## License

Catalog data (`tools.json`, the generated `README.md`) is released under **CC0-1.0** so
anyone can copy, fork, and build on the list. By contributing you agree to release your
additions under the same terms.
