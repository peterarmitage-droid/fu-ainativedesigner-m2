import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';

const meta = {
  title: 'Components/Heading',
  component: Heading,
  args: { level: 2, children: 'Suggested for you' },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Level2: Story = {};

export const Levels: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      <Heading level={1}>Catalog</Heading>
      <Heading level={2}>Suggested for you</Heading>
      <Heading level={3}>Der Schwarm</Heading>
      <Heading level={4}>Available at</Heading>
    </div>
  ),
};
