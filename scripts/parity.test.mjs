// The parity check must pass on a matching Figma manifest and catch a deliberate mismatch.
import { describe, expect, it } from 'vitest';
import { compare } from './parity-lib.mjs';

const spec = {
  Button: {
    properties: {
      variant: { kind: 'variant', values: ['primary', 'ghost'], default: 'primary' },
      disabled: { kind: 'boolean', default: 'false' },
      children: { kind: 'text', optional: false },
      hint: { kind: 'text', optional: true },
    },
    notExpressible: {},
  },
};
const matching = {
  components: {
    Button: {
      key: 'abc',
      properties: {
        variant: { type: 'VARIANT', values: ['primary', 'ghost'], default: 'primary' },
        disabled: { type: 'VARIANT', values: ['false', 'true'], default: 'false' },
        children: { type: 'TEXT', default: 'Reserve' },
        hint: { type: 'TEXT', default: 'Hint' },
        hasHint: { type: 'BOOLEAN', default: false },
      },
    },
  },
};

describe('parity check', () => {
  it('passes when Figma matches code', () => {
    expect(compare(spec, matching).filter((r) => !r.ok)).toEqual([]);
  });

  it('catches a renamed value (Medium vs md style drift)', () => {
    const drifted = structuredClone(matching);
    drifted.components.Button.properties.variant.values = ['Primary', 'ghost'];
    drifted.components.Button.properties.variant.default = 'Primary';
    const bad = compare(spec, drifted).filter((r) => !r.ok);
    expect(bad.map((r) => r.check)).toEqual(['allowed values', 'default']);
  });

  it('catches a missing component and an extra property', () => {
    const drifted = structuredClone(matching);
    drifted.components.Button.properties.tone = { type: 'VARIANT', values: ['a'], default: 'a' };
    drifted.components.Pizza = { properties: {} };
    const bad = compare(spec, drifted).filter((r) => !r.ok);
    expect(bad.map((r) => `${r.component}.${r.property}`)).toEqual(['Button.tone', 'Pizza.—']);
  });
});
