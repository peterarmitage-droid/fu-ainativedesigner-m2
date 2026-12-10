import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid/Grid';
import { Text } from '../../components/Text/Text';

const Box = ({ label }: { label: string }) => (
  <div style={{ padding: 'var(--space-3)', background: 'var(--color-background-accent-subtle)', borderRadius: 'var(--radius-sm)' }}>
    <Text size="sm">{label}</Text>
  </div>
);

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  args: { gap: '4', min: '160px', children: null },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Grid min="160px">
      {['One', 'Two', 'Three', 'Four', 'Five'].map((label) => (
        <Box key={label} label={label} />
      ))}
    </Grid>
  ),
};
