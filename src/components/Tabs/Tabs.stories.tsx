import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';
import { Text } from '../Text/Text';

const items = [
  { value: 'books', label: 'Books', content: <Text>Physical books at your branch.</Text> },
  { value: 'ebooks', label: 'E-books', content: <Text>Read now on any device.</Text> },
  { value: 'events', label: 'Events', content: <Text>Readings and workshops this month.</Text> },
];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { items, value: 'books' },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Tabs {...args} value={value} onChange={setValue} />;
  },
};
