import type { ReactNode } from 'react';
import styles from '../layout.module.css';

export interface ClusterProps {
  /** Space between children, as a space token. */
  gap?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12';
  /** Horizontal distribution. */
  justify?: 'start' | 'center' | 'end' | 'between';
  /** Vertical alignment. */
  align?: 'start' | 'center' | 'end';
  /** Children, laid out in a row that wraps when space runs out. */
  children: ReactNode;
}

/**
 * Lays children out in a wrapping row: button rows, chip groups, metadata.
 */
export function Cluster({ gap = '2', justify = 'start', align = 'center', children }: ClusterProps) {
  const map = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' } as const;
  return (
    <div className={styles.cluster} style={{ gap: `var(--space-${gap})`, justifyContent: map[justify], alignItems: map[align] }}>
      {children}
    </div>
  );
}
