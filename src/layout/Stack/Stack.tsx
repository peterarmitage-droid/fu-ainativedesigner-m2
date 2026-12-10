import type { ReactNode } from 'react';
import styles from '../layout.module.css';

export interface StackProps {
  /** Space between children, as a space token (e.g. "4" = --space-4 = 16px). */
  gap?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12';
  /** Horizontal alignment of children. */
  align?: 'stretch' | 'start' | 'center' | 'end';
  /** Children, laid out top to bottom. */
  children: ReactNode;
}

/**
 * Lays children out vertically with even spacing. The default layout for anything that reads top to bottom.
 */
export function Stack({ gap = '4', align = 'stretch', children }: StackProps) {
  return (
    <div className={styles.stack} style={{ gap: `var(--space-${gap})`, alignItems: { stretch: 'stretch', start: 'flex-start', center: 'center', end: 'flex-end' }[align] }}>
      {children}
    </div>
  );
}
