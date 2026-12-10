// Test-site shell: renders only the prototype, no Storybook UI.
// index.html?task=N starts task N from tasks.config.json; index.html alone shows the task picker.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles/global.css';
import { Heading, Link, Page, Stack, Text } from '../src/index';
import { Prototype } from '@prototype/index';
import config from '@prototype/tasks.config.json';

type Task = { id: number; label: string; start: string; latencyMs?: number; resolvesTo?: string };
type PrototypeProps = Parameters<typeof Prototype>[0];

const tasks = config.tasks as Task[];
const params = new URLSearchParams(window.location.search);
const task = tasks.find((t) => String(t.id) === params.get('task'));
document.title = config.title;

function Picker() {
  return (
    <Stack gap="6">
      <Heading level={1}>{config.title}</Heading>
      <Text tone="subtle">Choose the task you were given. Each one starts the prototype in the right place.</Text>
      <Stack gap="4">
        {tasks.map((t) => (
          <Stack gap="1" key={t.id}>
            <Link href={`?task=${t.id}`} variant="standalone">{`Task ${t.id}`}</Link>
            <Text size="sm">{t.label}</Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page width="narrow">
      {task ? (
        <Prototype
          state={task.start as PrototypeProps['state']}
          latencyMs={task.latencyMs}
          resolvesTo={task.resolvesTo as PrototypeProps['resolvesTo']}
        />
      ) : (
        <Picker />
      )}
    </Page>
  </StrictMode>,
);
