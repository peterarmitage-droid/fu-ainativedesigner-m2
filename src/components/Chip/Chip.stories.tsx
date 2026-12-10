import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta = {
  title: 'Components/Chip',
  component: Chip,
  args: { children: 'Krimi', variant: 'suggestion' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A starting point the user can tap instead of typing. */
export const Suggestion: Story = {};

export const Suggestions: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
      <Chip>Krimi</Chip>
      <Chip>Sachbuch</Chip>
      <Chip>Kinderbuch</Chip>
      <Chip>A short read for the S-Bahn</Chip>
    </div>
  ),
};

export const Filter: Story = { args: { variant: 'filter', children: 'Available now' } };

export const FilterSelected: Story = { args: { variant: 'filter', selected: true, children: 'Available now', onRemove: () => {} } };
