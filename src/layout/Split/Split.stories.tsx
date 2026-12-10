import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Stack/Stack';
import { Split } from '../Split/Split';
import { Button } from '../../components/Button/Button';
import { Card } from '../../components/Card/Card';
import { Heading } from '../../components/Heading/Heading';
import { Image } from '../../components/Image/Image';
import { Text } from '../../components/Text/Text';

const meta = {
  title: 'Layout/Split',
  component: Split,
  args: { gap: '4', fraction: '1/3', children: [null, null] },
} satisfies Meta<typeof Split>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card>
      <Split fraction="1/3">
        <Image alt="Cover of Der Schwarm" />
        <Stack gap="2" align="start">
          <Heading level={3}>Der Schwarm</Heading>
          <Text size="sm" tone="subtle">Frank Schätzing</Text>
          <Button size="sm">Reserve</Button>
        </Stack>
      </Split>
    </Card>
  ),
};
