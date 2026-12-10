import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta = {
  title: 'Components/Text',
  component: Text,
  args: { children: 'Because you borrowed three Nordic crime novels this year', size: 'md' },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Body: Story = {};

export const Subtle: Story = { args: { size: 'sm', tone: 'subtle', children: 'Frank Schätzing' } };

/** Long text clamped to two lines, e.g. a reason line at its 90-character limit in a narrow card. */
export const Clamped: Story = {
  args: {
    size: 'sm',
    maxLines: 2,
    children: 'Because you borrowed Die Vermessung der Welt and two other German science titles this year',
  },
  decorators: [(Story) => <div style={{ width: 200 }}><Story /></div>],
};
