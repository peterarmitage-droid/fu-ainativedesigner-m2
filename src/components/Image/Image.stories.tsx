import type { Meta, StoryObj } from '@storybook/react-vite';
import { Image } from './Image';

const meta = {
  title: 'Components/Image',
  component: Image,
  args: { alt: 'Cover of Der Schwarm', ratio: '3:4' },
  decorators: [(Story) => <div style={{ width: 160 }}><Story /></div>],
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

/** No src: the placeholder keeps the layout stable. Fixtures in this course use placeholders, not real covers. */
export const Placeholder: Story = {};

export const Square: Story = { args: { ratio: '1:1' } };

export const Wide: Story = { args: { ratio: '16:9' } };
