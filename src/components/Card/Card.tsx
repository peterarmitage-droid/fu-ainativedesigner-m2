import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Card.module.css';

export interface CardProps {
  /** outlined for content in lists; elevated for content that floats above the page. */
  variant?: 'outlined' | 'elevated';
  /** Inner spacing. */
  padding?: 'sm' | 'md' | 'lg';
  /** Card content. Compose with Stack and the other components. */
  children: ReactNode;
}

/**
 * A container that groups related content. Holds no behavior of its own.
 */
export function Card({ variant = 'outlined', padding = 'md', children }: CardProps) {
  return <div className={cx(styles.card, styles[variant], styles[padding])}>{children}</div>;
}
