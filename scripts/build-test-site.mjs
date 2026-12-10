#!/usr/bin/env node
// Builds a standalone test site for unmoderated testing (Useberry website test, Netlify Drop).
// Usage: npm run build:test [-- --prototype <folder>]   (default: _template)
// Output: test-site/index.html (task picker), index.html?task=N (task start states).
import { existsSync, readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const args = process.argv.slice(2);
const name = args.includes('--prototype') ? args[args.indexOf('--prototype') + 1] : '_template';
const protoDir = resolve('src/prototypes', name);
const outDir = resolve('test-site');

for (const f of ['index.ts', 'tasks.config.json']) {
  if (!existsSync(join(protoDir, f))) {
    console.error(`Missing ${f} in src/prototypes/${name}. Copy it from src/prototypes/_template.`);
    process.exit(1);
  }
}

await build({
  configFile: false,
  root: resolve('test-site-src'),
  base: './',
  logLevel: 'warn',
  plugins: [react()],
  resolve: { alias: { '@prototype': protoDir } },
  build: { outDir, emptyOutDir: true, modulePreload: { polyfill: false } },
});

// Optional Useberry snippet, injected as-is into <head>.
const html = join(outDir, 'index.html');
const cfgPath = join(protoDir, 'useberry.config.json');
const snippet = existsSync(cfgPath) ? (JSON.parse(readFileSync(cfgPath, 'utf8')).snippet ?? '').trim() : '';
writeFileSync(html, readFileSync(html, 'utf8').replace('<!-- useberry-snippet -->', snippet));

// B4-b: the prototype must not make network requests. Scan the built JS for request APIs.
const files = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? files(join(d, f)) : [join(d, f)]));
const patterns = [/\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /new\s+WebSocket/, /new\s+EventSource/, /import\s*\(\s*["']https?:/];
const hits = [];
for (const f of files(outDir).filter((f) => f.endsWith('.js'))) {
  const src = readFileSync(f, 'utf8');
  for (const p of patterns) if (p.test(src)) hits.push(`${f.replace(outDir + '/', '')}: ${p}`);
}
if (hits.length) {
  console.error('Network request code found in the test site build:\n  ' + hits.join('\n  '));
  process.exit(1);
}

const tasks = JSON.parse(readFileSync(join(protoDir, 'tasks.config.json'), 'utf8')).tasks;
console.log(`Test site built from src/prototypes/${name} → test-site/`);
console.log('  index.html            task picker');
for (const t of tasks) console.log(`  index.html?task=${t.id}     starts in ${t.start}`);
console.log(snippet ? '  Useberry snippet injected.' : '  No Useberry snippet (useberry.config.json is empty).');
console.log('  No network request code found.');
