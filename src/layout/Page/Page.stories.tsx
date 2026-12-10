import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Stack/Stack';
import { Page } from '../Page/Page';
import { Heading } from '../../components/Heading/Heading';
import { Text } from '../../components/Text/Text';

const meta = {
  title: 'Layout/Page',
  component: Page,
  args: { width: 'narrow', children: null },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Page width="narrow">
      <Stack gap="4">
        <Heading level={1}>Catalog</Heading>
        <Text>Page centers content and sets the maximum width.</Text>
      </Stack>
    </Page>
  ),
};
