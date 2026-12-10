// Gap components: elements the Playground Design System doesn't have yet.
// Each is composed only from existing components and tokens. They are proposals
// for the design system team, not new components (see AGENTS.md, "Gaps").
import { Badge, Cluster, Text } from '../../index';
import type { Evidence } from './types';

/** GAP: reason line. Why this result was suggested, in one or two lines. */
export function GapReasonLine({ children }: { children: string }) {
  return (
    <Text size="sm" tone="subtle" maxLines={2}>
      {children}
    </Text>
  );
}

const evidenceWords: Record<Evidence['level'], string> = {
  strong: 'Based on',
  weak: 'Only based on',
  none: 'Nothing to go on yet',
};

/** GAP: evidence line. Says in words how much the system had to go on. Never a number score. */
export function GapEvidenceLine({ evidence }: { evidence: Evidence }) {
  const text =
    evidence.level === 'none'
      ? evidenceWords.none
      : `${evidenceWords[evidence.level]} ${evidence.records_used} ${evidence.records_used === 1 ? 'book' : 'books'} you borrowed`;
  return (
    <Cluster gap="2">
      <Badge tone="info">Suggested by AI</Badge>
      <Text size="sm" tone="subtle" as="span">
        {text}
      </Text>
    </Cluster>
  );
}
