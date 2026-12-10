import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { Heading } from '../Heading/Heading';
import { Text } from '../Text/Text';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    variant: 'outlined',
    padding: 'md',
    children: (
      <>
        <Heading level={3}>Der Schwarm</Heading>
        <Text tone="subtle">Frank Schätzing</Text>
      </>
    ),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Outlined: Story = {};

export const Elevated: Story = { args: { variant: 'elevated' } };

export const Padding: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      <Card {...args} padding="sm" />
      <Card {...args} padding="md" />
      <Card {...args} padding="lg" />
    </div>
  ),
};
