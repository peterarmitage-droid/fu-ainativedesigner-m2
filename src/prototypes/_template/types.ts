/** The six states of the AI output element. Cold start and waiting have no payload of their own. */
export type OutputState = 'high_confidence' | 'low_confidence' | 'no_result' | 'error' | 'cold_start' | 'waiting';

/** Extra state for features that act on the user's behalf. */
export type AgentState = 'awaiting_approval';

export type PrototypeState = OutputState | AgentState;

export interface Evidence {
  /** How much the system had to go on. Render this as words, never as a number or percentage. */
  level: 'strong' | 'weak' | 'none';
  basis: string;
  records_used: number;
}

export interface Result {
  id: string;
  title: string;
  author: string;
  reason: string;
  available_at: string;
}

export interface Payload {
  state: 'high_confidence' | 'low_confidence' | 'no_result' | 'error' | 'awaiting_approval';
  evidence: Evidence;
  results: Result[];
  error?: { kind: 'timeout' | 'refused' | 'unavailable'; retryable: boolean };
  proposed_action?: { kind: string; summary: string; result_id: string };
  reversible?: boolean;
  expires_at?: string;
}
