import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

export interface BadgeProps {
  /** Meaning of the label. Always readable as text; color only reinforces it. */
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
  /** Badge text. One or two words. */
  children: string;
}

/**
 * A small, non-interactive status label, e.g. "Available now" or "E-book".
 */
export function Badge({ tone = 'neutral', children }: BadgeProps) {
  return <span className={cx(styles.badge, styles[tone])}>{children}</span>;
}
