import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Alert.module.css';

export interface AlertProps {
  /** Meaning of the message. warning and danger are announced immediately to screen readers. */
  tone?: 'info' | 'success' | 'warning' | 'danger' | 'neutral';
  /** Short bold title. Optional. */
  title?: string;
  /** Message body. Plain language: say what happened and what the user can do. */
  children: ReactNode;
  /** Optional action, usually a Button or Link. */
  action?: ReactNode;
}

/**
 * Shows a message about the current view. Tone is always carried by text and an icon, never by color alone.
 */
export function Alert({ tone = 'info', title, children, action }: AlertProps) {
  const urgent = tone === 'warning' || tone === 'danger';
  return (
    <div className={cx(styles.alert, styles[tone])} role={urgent ? 'alert' : 'status'}>
      <span className={styles.icon} aria-hidden="true">
        {icons[tone]}
      </span>
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        <div className={styles.message}>{children}</div>
        {action && <div className={styles.action}>{action}</div>}
      </div>
    </div>
  );
}

const icons: Record<NonNullable<AlertProps['tone']>, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '!',
  neutral: '•',
};
