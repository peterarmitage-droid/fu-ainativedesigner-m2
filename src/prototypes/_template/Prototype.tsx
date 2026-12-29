import { useEffect, useState } from 'react';
import {
  Alert, Button, Card, Chip, Cluster, Heading, Link, Skeleton, Stack, Text, Toast,
} from '../../index';
import { fixtures } from './fixtures';
import { GapEvidenceLine, GapReasonLine } from './gaps';
import type { Payload, PrototypeState, Result } from './types';
import { WAIT, useWaitingSequence } from './waiting';

export interface PrototypeProps {
  /** State to start in. In Storybook, change it with the state control. */
  state: PrototypeState;
  /** How long the fake model takes in the waiting state, in ms. 15000 or more fails to the error state. */
  latencyMs?: number;
  /** State the wait resolves to when it doesn't fail. */
  resolvesTo?: 'high_confidence' | 'low_confidence' | 'no_result';
}

const TASTES = ['Krimi', 'Berlin', 'Short books', 'History', 'Ocean', 'Humor', 'Graphic novels'];
const FALLBACK = ['Popular in Berlin this month', 'Staff picks at your branch', 'New arrivals'];

/**
 * Template for an AI output element with all six states plus the agent example.
 * Copy this folder, replace the fixtures and copy with your scenario's, and keep the state logic.
 */
export function Prototype({ state: initial, latencyMs = 2500, resolvesTo = 'high_confidence' }: PrototypeProps) {
  const [state, setState] = useState<PrototypeState>(initial);
  const [before, setBefore] = useState<PrototypeState>('high_confidence');
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [tastes, setTastes] = useState<string[]>([]);
  const [target, setTarget] = useState<'high_confidence' | 'low_confidence' | 'no_result'>(resolvesTo);

  useEffect(() => { setState(initial); setToast(null); setDismissed([]); }, [initial]);
  useEffect(() => { setTarget(resolvesTo); }, [resolvesTo]);

  const phase = useWaitingSequence(state === 'waiting', latencyMs);
  useEffect(() => {
    if (state !== 'waiting') return;
    if (phase === 'failed') setState('error');
    if (phase === 'done') {
      setDismissed([]);
      setState(target);
    }
  }, [phase, state, target]);

  const ask = (to: typeof target = 'high_confidence') => {
    setBefore(state);
    setTarget(to);
    setToast(null);
    setState('waiting');
  };

  const payload: Payload | undefined =
    state === 'cold_start' ? fixtures.no_result : state === 'waiting' ? undefined : fixtures[state];

  return (
    <Stack gap="6">
      <Heading level={2}>Suggested for you</Heading>
      {state === 'high_confidence' || state === 'low_confidence' ? (
        <Results
          payload={payload!}
          dismissed={dismissed}
          onReserve={(r) => setToast({ text: `Reserved ${r.title} at ${r.available_at}.` })}
          onDismiss={(r) => {
            setDismissed((d) => [...d, r.id]);
            setToast({ text: 'Removed from your suggestions.', undo: () => setDismissed((d) => d.filter((x) => x !== r.id)) });
          }}
          onRefine={() => setState('cold_start')}
          onLookAgain={() => ask('no_result')}
        />
      ) : null}

      {state === 'no_result' && (
        <Stack gap="4">
          <GapEvidenceLine evidence={fixtures.no_result.evidence} />
          <Text>Nothing stood out from your reading history this time.</Text>
          <Fallback />
          <Cluster gap="3">
            <Button variant="secondary" onClick={() => setState('cold_start')}>Tell us what you like</Button>
          </Cluster>
        </Stack>
      )}

      {state === 'cold_start' && (
        <Stack gap="4">
          <Text>Pick up to three things you enjoy and we'll suggest something to start with.</Text>
          <Cluster gap="2">
            {TASTES.map((t) => (
              <Chip
                key={t}
                variant="filter"
                selected={tastes.includes(t)}
                onClick={() => setTastes((s) => (s.includes(t) ? s.filter((x) => x !== t) : s.length < 3 ? [...s, t] : s))}
              >
                {t}
              </Chip>
            ))}
          </Cluster>
          <Cluster gap="3">
            <Button disabled={tastes.length === 0} onClick={() => ask(tastes.length === 1 ? 'low_confidence' : 'high_confidence')}>
              Show suggestions
            </Button>
          </Cluster>
          <Fallback />
        </Stack>
      )}

      {state === 'waiting' && (
        <Stack gap="4">
          <div role="status" aria-live="polite">
            {phase !== 'quiet' && <Text tone="subtle">Looking at your borrowing history…</Text>}
          </div>
          {phase === 'cancelable' && (
            <Cluster gap="3">
              <Text size="sm" tone="subtle" as="span">This is taking longer than usual.</Text>
              <Button variant="secondary" size="sm" onClick={() => { setState(before === 'waiting' ? 'high_confidence' : before); setToast({ text: 'Cancelled. Your suggestions haven’t changed.' }); }}>Cancel</Button>
            </Cluster>
          )}
          {phase !== 'quiet' &&
            [1, 2, 3].map((i) => (
              <Card key={i} variant="outlined" padding="md">
                <Skeleton shape="text" lines={4} />
              </Card>
            ))}
        </Stack>
      )}

      {state === 'error' && (
        <Stack gap="4">
          <Alert tone="danger" title="We couldn't get suggestions just now" action={<Button variant="secondary" size="sm" onClick={() => ask()}>Try again</Button>}>
            Your reading list is unchanged.
          </Alert>
          <Link href="#staff-picks" variant="standalone">Browse staff picks instead</Link>
        </Stack>
      )}

      {state === 'awaiting_approval' && <Approval payload={fixtures.awaiting_approval} onDone={(text) => { setToast({ text }); setState('high_confidence'); }} />}

      {toast && (
        <Toast tone="neutral" action={toast.undo ? <Button variant="ghost" size="sm" onClick={() => { toast.undo!(); setToast(null); }}>Undo</Button> : undefined}>
          {toast.text}
        </Toast>
      )}
    </Stack>
  );
}

function Results({ payload, dismissed, onReserve, onDismiss, onRefine, onLookAgain }: {
  payload: Payload;
  dismissed: string[];
  onReserve: (r: Result) => void;
  onDismiss: (r: Result) => void;
  onRefine: () => void;
  /** Runs when every suggestion is dismissed. This is the click route to the no-result state. */
  onLookAgain: () => void;
}) {
  const weak = payload.evidence.level === 'weak';
  const shown = payload.results.filter((r) => !dismissed.includes(r.id));
  return (
    <Stack gap="4">
      <GapEvidenceLine evidence={payload.evidence} />
      {weak && <Text>One idea to start with. Tell us more and we can do better.</Text>}
      {shown.map((r) => (
        <Card key={r.id} variant="outlined" padding="md">
          <Stack gap="2">
            <Heading level={3}>{r.title}</Heading>
            <Text size="sm">{r.author} · available at {r.available_at}</Text>
            <GapReasonLine>{r.reason}</GapReasonLine>
            <Cluster gap="2">
              <Button size="sm" onClick={() => onReserve(r)}>Reserve</Button>
              <Button size="sm" variant="ghost" onClick={() => onDismiss(r)}>Not for me</Button>
            </Cluster>
          </Stack>
        </Card>
      ))}
      {shown.length === 0 && <Text tone="subtle">You've dismissed every suggestion. Look again, or tell us more.</Text>}
      <Cluster gap="3">
        {shown.length === 0 && <Button onClick={onLookAgain}>Look again</Button>}
        <Button variant={weak ? 'secondary' : 'ghost'} onClick={onRefine}>Tell us what you like</Button>
      </Cluster>
    </Stack>
  );
}

function Fallback() {
  return (
    <Stack gap="2">
      <Heading level={3}>Or browse on your own</Heading>
      <Cluster gap="4">
        {FALLBACK.map((f) => <Link key={f} href="#browse" variant="standalone">{f}</Link>)}
      </Cluster>
    </Stack>
  );
}

function Approval({ payload, onDone }: { payload: Payload; onDone: (toast: string) => void }) {
  const action = payload.proposed_action!;
  const expires = new Date(payload.expires_at!).toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' });
  return (
    <Card variant="elevated" padding="lg">
      <Stack gap="3">
        <GapEvidenceLine evidence={payload.evidence} />
        <Heading level={3}>Ready when you are</Heading>
        <Text>{action.summary}.</Text>
        <Text size="sm" tone="subtle">
          {payload.reversible ? 'You can cancel the reservation any time before pick-up.' : 'This can’t be undone.'} This offer holds until {expires}.
        </Text>
        <Cluster gap="3">
          <Button onClick={() => onDone('Reserved. We’ll email you when it’s ready.')}>Reserve it</Button>
          <Button variant="secondary" onClick={() => onDone('Not reserved. Nothing has changed.')}>Not now</Button>
        </Cluster>
      </Stack>
    </Card>
  );
}

export { WAIT };
