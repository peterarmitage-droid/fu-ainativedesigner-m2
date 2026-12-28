import type { Meta, StoryObj } from '@storybook/react-vite';
import { Prototype } from './Prototype';
import { WAIT } from './waiting';

/**
 * Template prototype: the AI output element in all six states, plus the agent example.
 * Each state is its own story. "Playground" has a state control and a delay control.
 */
const meta = {
  // In your copy, change this to your feature's name (for example 'Prototypes/Komoot').
  // Two story files with the same title stop Storybook with "Duplicate stories with id".
  title: 'Prototypes/_template',
  component: Prototype,
  parameters: { layout: 'padded' },
  argTypes: {
    state: {
      control: 'select',
      options: ['high_confidence', 'low_confidence', 'no_result', 'error', 'cold_start', 'waiting', 'awaiting_approval'],
    },
    latencyMs: {
      control: { type: 'range', min: 0, max: 20000, step: 500 },
      description: `Fake model latency. Skeleton at ${WAIT.skeletonAfterMs} ms, cancel at ${WAIT.cancelAfterMs} ms, error at ${WAIT.failAfterMs} ms.`,
    },
    resolvesTo: { control: 'select', options: ['high_confidence', 'low_confidence', 'no_result'] },
  },
  args: { state: 'high_confidence', latencyMs: 2500, resolvesTo: 'high_confidence' },
} satisfies Meta<typeof Prototype>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Switch between every state with the controls. */
export const Playground: Story = {};
/** Strong evidence: three results, each with a reason and one-tap action. */
export const HighConfidence: Story = { args: { state: 'high_confidence' } };
/** Weak evidence: one result, honest framing, refine path up front. */
export const LowConfidence: Story = { args: { state: 'low_confidence' } };
/** Nothing cleared the bar: say so, show the fallback, offer a refine path. */
export const NoResult: Story = { args: { state: 'no_result' } };
/** Something broke: plain language, nothing lost, a non-AI next step. */
export const Failure: Story = { args: { state: 'error' } };
/** A new user: the no-result payload plus onboarding (taste picker). */
export const ColdStart: Story = { args: { state: 'cold_start' } };
/** The wait as a sequence. Raise latencyMs above 6000 to see cancel, to 15000 to see it fail. */
export const Waiting: Story = { args: { state: 'waiting', latencyMs: 8000 } };
/** Agent variant: the feature proposes an action and waits for approval. */
export const AwaitingApproval: Story = { args: { state: 'awaiting_approval' } };
