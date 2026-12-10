import { useEffect, useState } from 'react';

/** Thresholds for the waiting sequence. Each one is a design decision: change them on purpose. */
export const WAIT = {
  /** Before this, show nothing new: most responses arrive in time and a flash of skeleton is noise. */
  skeletonAfterMs: 800,
  /** From here the user can cancel. */
  cancelAfterMs: 6000,
  /** At this point the wait fails to the error state. */
  failAfterMs: 15000,
};

export type WaitPhase = 'quiet' | 'skeleton' | 'cancelable' | 'failed' | 'done';

/**
 * Runs the waiting sequence on timers.
 * latencyMs is how long the (fake) model takes. If it is longer than failAfterMs, the wait fails.
 */
export function useWaitingSequence(active: boolean, latencyMs: number): WaitPhase {
  const [phase, setPhase] = useState<WaitPhase>('quiet');
  useEffect(() => {
    if (!active) return;
    setPhase('quiet');
    const timers: number[] = [];
    const at = (ms: number, p: WaitPhase) => timers.push(window.setTimeout(() => setPhase(p), ms));
    const end = Math.min(latencyMs, WAIT.failAfterMs);
    if (end > WAIT.skeletonAfterMs) at(WAIT.skeletonAfterMs, 'skeleton');
    if (end > WAIT.cancelAfterMs) at(WAIT.cancelAfterMs, 'cancelable');
    at(end, latencyMs >= WAIT.failAfterMs ? 'failed' : 'done');
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, latencyMs]);
  return phase;
}
