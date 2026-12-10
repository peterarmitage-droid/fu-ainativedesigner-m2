import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';
import { Button } from '../Button/Button';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  args: { children: 'Removed from your suggestions.', tone: 'neutral' },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const SuccessWithUndo: Story = {
  args: { tone: 'success', children: 'Reserved at Stadtbibliothek Pankow.', action: <Button variant="secondary" size="sm">Undo</Button> },
};

export const Danger: Story = { args: { tone: 'danger', children: 'Reservation failed. Nothing was reserved.' } };
