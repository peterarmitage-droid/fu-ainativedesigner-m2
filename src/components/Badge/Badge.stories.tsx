import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'E-book', tone: 'neutral' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
      <Badge tone="neutral">E-book</Badge>
      <Badge tone="info">New</Badge>
      <Badge tone="success">Available now</Badge>
      <Badge tone="warning">Waiting list</Badge>
      <Badge tone="danger">Overdue</Badge>
    </div>
  ),
};
