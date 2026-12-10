import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const branches = [
  { value: 'pankow', label: 'Stadtbibliothek Pankow' },
  { value: 'neukoelln', label: 'Helene-Nathan-Bibliothek Neukölln' },
  { value: 'mitte', label: 'Philipp-Schaeffer-Bibliothek Mitte' },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  args: { label: 'Pick-up branch', options: branches, value: 'pankow' },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = { args: { hint: 'Where you want to collect reservations.' } };

export const WithError: Story = { args: { error: 'This branch is closed for renovation.' } };

export const Disabled: Story = { args: { disabled: true } };
