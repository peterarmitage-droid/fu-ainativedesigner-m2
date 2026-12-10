#!/usr/bin/env node
// Usage:
//   npm run parity                    compare code with figma/figma-manifest.json
//   npm run parity -- --spec          print the spec the Figma library must match (JSON)
//   npm run parity -- --figma <file>  compare against another Figma manifest
// Needs a static build first: npm run build-storybook
import { readFileSync, existsSync } from 'node:fs';
import { readCodeManifest, expectedFigmaSpec, compare } from './parity-lib.mjs';

const args = process.argv.slice(2);
const figmaPath = args.includes('--figma') ? args[args.indexOf('--figma') + 1] : 'figma/figma-manifest.json';

const spec = expectedFigmaSpec(readCodeManifest('storybook-static/manifests/components.json'));

if (args.includes('--spec')) {
  console.log(JSON.stringify({ components: spec }, null, 2));
  process.exit(0);
}

if (!existsSync(figmaPath)) {
  console.error(`No Figma manifest at ${figmaPath}. Generate it from the Figma library first (see figma/README.md).`);
  process.exit(2);
}

const rows = compare(spec, JSON.parse(readFileSync(figmaPath, 'utf8')));
const failures = rows.filter((r) => !r.ok);

console.log(`Parity check: code (source of truth) vs ${figmaPath}\n`);
const byComponent = Object.groupBy(rows, (r) => r.component);
for (const [component, list] of Object.entries(byComponent)) {
  const bad = list.filter((r) => !r.ok);
  console.log(`${bad.length ? '✗' : '✓'} ${component} (${list.length - bad.length}/${list.length} checks)`);
  for (const r of bad) console.log(`    ✗ ${r.property} · ${r.check}: ${r.detail}`);
}
const skipped = Object.entries(spec).flatMap(([c, s]) => Object.keys(s.notExpressible).map((p) => `${c}.${p}`));
console.log(`\nNot compared (not expressible in Figma, listed in figma/GAPS.md): ${skipped.join(', ')}`);
console.log(`\n${failures.length === 0 ? 'PASS' : 'FAIL'}: ${rows.length - failures.length}/${rows.length} checks match, ${failures.length} mismatch(es).`);
process.exit(failures.length === 0 ? 0 : 1);
