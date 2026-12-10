import type { Meta, StoryObj } from '@storybook/react-vite';
import { Cluster } from '../Cluster/Cluster';
import { Button } from '../../components/Button/Button';
import { Chip } from '../../components/Chip/Chip';

const meta = {
  title: 'Layout/Cluster',
  component: Cluster,
  args: { gap: '2', justify: 'start', align: 'center', children: null },
} satisfies Meta<typeof Cluster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Cluster gap="2">
      <Chip>Krimi</Chip>
      <Chip>Sachbuch</Chip>
      <Chip>Kinderbuch</Chip>
      <Button variant="ghost" size="sm">More like this</Button>
    </Cluster>
  ),
};
