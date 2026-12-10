import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert';
import { Button } from '../Button/Button';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  args: { tone: 'info', children: 'Your reservation is waiting at Stadtbibliothek Pankow.' },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Success: Story = { args: { tone: 'success', title: 'Reserved', children: 'We will email you when it is ready to collect.' } };

export const Warning: Story = { args: { tone: 'warning', children: 'This title has a long waiting list.' } };

export const Danger: Story = { args: { tone: 'danger', title: 'Reservation failed', children: 'Nothing was reserved. Try again in a few minutes.' } };

/** A calm message when something didn't work but nothing is wrong with the user's data. */
export const NeutralWithAction: Story = {
  args: {
    tone: 'neutral',
    children: 'We could not load suggestions just now. Your reading list is unchanged.',
    action: <Button variant="secondary" size="sm">Browse staff picks</Button>,
  },
};
