import type { ReactNode } from 'react';
import styles from '../layout.module.css';

export interface GridProps {
  /** Space between cells, as a space token. */
  gap?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12';
  /** Minimum cell width. Columns are added or removed to fit the container. */
  min?: '120px' | '160px' | '200px' | '240px' | '320px';
  /** Cells. */
  children: ReactNode;
}

/**
 * A responsive grid of equal cells, e.g. a row of result cards. No breakpoints: it fits as many columns as the minimum width allows.
 */
export function Grid({ gap = '4', min = '200px', children }: GridProps) {
  return (
    <div className={styles.grid} style={{ gap: `var(--space-${gap})`, gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}, 100%), 1fr))` }}>
      {children}
    </div>
  );
}
