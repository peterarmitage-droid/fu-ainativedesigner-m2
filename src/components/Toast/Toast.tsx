import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Toast.module.css';

export interface ToastProps {
  /** Meaning of the message. */
  tone?: 'neutral' | 'success' | 'danger';
  /** One short sentence confirming what just happened. */
  children: string;
  /** Optional single action, e.g. Undo. Usually a Button variant="ghost" size="sm". */
  action?: ReactNode;
}

/**
 * A brief confirmation after an action, e.g. "Reserved. Undo". Announced politely to screen readers. Positioning and timing are the page's job.
 */
export function Toast({ tone = 'neutral', children, action }: ToastProps) {
  return (
    <div className={cx(styles.toast, styles[tone])} role="status" aria-live="polite">
      <span className={styles.message}>{children}</span>
      {action && <span className={styles.action}>{action}</span>}
    </div>
  );
}
