import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Reserve', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The main action in a view. One per view. */
export const Primary: Story = {};

/** A secondary action next to a primary one. */
export const Secondary: Story = { args: { variant: 'secondary', children: 'Browse staff picks' } };

/** Low-emphasis actions, e.g. "Not for me" on a card. */
export const Ghost: Story = { args: { variant: 'ghost', size: 'sm', children: 'Not for me' } };

/** Destructive actions. */
export const Danger: Story = { args: { variant: 'danger', children: 'Cancel reservation' } };

/** All three sizes. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
};

/** Loading keeps the label and blocks clicks. */
export const Loading: Story = { args: { loading: true, children: 'Reserving' } };

export const Disabled: Story = { args: { disabled: true } };
