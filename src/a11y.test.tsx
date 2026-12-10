// Renders every story and runs axe on it. jsdom can't compute colors, so
// color contrast is checked separately against the tokens (scripts/contrast.test.mjs).
import { describe, expect, it, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { composeStories } from '@storybook/react-vite';
import axe from 'axe-core';
import type { ComponentType } from 'react';

const modules = import.meta.glob('./**/*.stories.tsx', { eager: true }) as Record<string, Record<string, unknown>>;

afterEach(cleanup);

for (const [path, mod] of Object.entries(modules)) {
  const stories = composeStories(mod as Parameters<typeof composeStories>[0]);
  describe(path, () => {
    for (const [name, composed] of Object.entries(stories)) {
      const Story = composed as ComponentType;
      it(`${name} has no axe violations`, async () => {
        const { container } = render(<Story />);
        const results = await axe.run(container, {
          rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
        });
        const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
        expect(summary).toEqual([]);
      });
    }
  });
}
