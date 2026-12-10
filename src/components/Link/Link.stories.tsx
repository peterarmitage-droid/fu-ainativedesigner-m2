import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';
import { Text } from '../Text/Text';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: { href: '#', children: 'See all suggestions', variant: 'standalone' },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standalone: Story = {};

export const Inline: Story = {
  render: () => (
    <Text>
      Suggestions use your borrowing history. <Link href="#">Why this?</Link>
    </Text>
  ),
};
