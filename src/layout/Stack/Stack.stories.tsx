import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Stack/Stack';
import { Text } from '../../components/Text/Text';

const Box = ({ label }: { label: string }) => (
  <div style={{ padding: 'var(--space-3)', background: 'var(--color-background-accent-subtle)', borderRadius: 'var(--radius-sm)' }}>
    <Text size="sm">{label}</Text>
  </div>
);

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  args: { gap: '3', align: 'stretch', children: null },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Stack gap="3">
      <Box label="One" />
      <Box label="Two" />
      <Box label="Three" />
    </Stack>
  ),
};
