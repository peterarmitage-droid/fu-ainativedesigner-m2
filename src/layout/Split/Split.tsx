import type { ReactNode } from 'react';
import styles from '../layout.module.css';

export interface SplitProps {
  /** Space between the two sides, as a space token. */
  gap?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12';
  /** Width of the first child. The second takes the rest. */
  fraction?: '1/4' | '1/3' | '1/2' | '2/3';
  /** Exactly two children. Below 480px of container width they stack. */
  children: [ReactNode, ReactNode];
}

/**
 * Places two children side by side, e.g. a book cover and its details. Stacks them in narrow containers.
 */
export function Split({ gap = '4', fraction = '1/3', children }: SplitProps) {
  const [a, b] = children;
  const columns = { '1/4': '1fr 3fr', '1/3': '1fr 2fr', '1/2': '1fr 1fr', '2/3': '2fr 1fr' }[fraction];
  return (
    <div className={styles.splitContainer}>
      <div className={styles.split} style={{ gap: `var(--space-${gap})`, ['--split-columns' as string]: columns }}>
        <div className={styles.splitItem}>{a}</div>
        <div className={styles.splitItem}>{b}</div>
      </div>
    </div>
  );
}
