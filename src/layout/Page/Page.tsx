import type { ReactNode } from 'react';
import styles from '../layout.module.css';

export interface PageProps {
  /** Maximum content width. */
  width?: 'narrow' | 'default' | 'wide';
  /** Page content, usually a Stack. */
  children: ReactNode;
}

/**
 * The outer frame of a screen: centers content, sets the maximum width and the page padding.
 */
export function Page({ width = 'default', children }: PageProps) {
  const max = { narrow: '640px', default: '960px', wide: '1200px' }[width];
  return (
    <main className={styles.page} style={{ maxWidth: max }}>
      {children}
    </main>
  );
}
