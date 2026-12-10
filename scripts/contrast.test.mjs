// Deterministic contrast check on token pairs, per mode (WCAG 2.2: 4.5:1 text, 3:1 UI).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const primitives = JSON.parse(readFileSync('tokens/primitives.json', 'utf8'));
const get = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);
const resolve = (semantic, ref) => {
  const path = ref.replace(/[{}]/g, '');
  const tok = get(semantic, path) ?? get(primitives, path);
  const value = tok.$value;
  return typeof value === 'string' && value.startsWith('{') ? resolve(semantic, value) : value;
};
const lum = (hex) => {
  const c = hex.replace('#', '').slice(0, 6).match(/../g).map((h) => parseInt(h, 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// [foreground, background, minimum]
const pairs = [
  ['text.default', 'background.default', 4.5],
  ['text.subtle', 'background.default', 4.5],
  ['text.subtle', 'background.subtle', 4.5],
  ['text.on-accent', 'background.accent', 4.5],
  ['text.on-accent', 'background.accent-hover', 4.5],
  ['text.on-accent', 'background.danger', 4.5],
  ['text.accent', 'background.default', 4.5],
  ['text.accent', 'background.accent-subtle', 4.5],
  ['text.danger', 'background.default', 4.5],
  ['text.info', 'background.info-subtle', 4.5],
  ['text.success', 'background.success-subtle', 4.5],
  ['text.warning', 'background.warning-subtle', 4.5],
  ['text.danger', 'background.danger-subtle', 4.5],
  ['text.default', 'background.neutral-subtle', 4.5],
  ['text.inverse', 'background.inverse', 4.5],
  ['border.strong', 'background.default', 3],
  ['border.focus', 'background.default', 3],
];

for (const mode of ['light', 'dark', 'grayscale']) {
  const semantic = JSON.parse(readFileSync(`tokens/semantic.${mode}.json`, 'utf8'));
  describe(`contrast: ${mode}`, () => {
    for (const [fg, bg, min] of pairs) {
      it(`${fg} on ${bg} ≥ ${min}:1`, () => {
        const r = ratio(resolve(semantic, `color.${fg}`), resolve(semantic, `color.${bg}`));
        expect(Math.round(r * 100) / 100).toBeGreaterThanOrEqual(min);
      });
    }
  });
}
