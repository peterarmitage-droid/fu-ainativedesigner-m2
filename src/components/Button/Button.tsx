import type { MouseEventHandler } from 'react';
import { cx } from '../../utils/cx';
import styles from './Button.module.css';

export interface ButtonProps {
  /** Visual emphasis. Use one primary button per view. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Size. Use sm inside cards and dense rows. */
  size?: 'sm' | 'md' | 'lg';
  /** Prevents interaction and dims the button. */
  disabled?: boolean;
  /** Shows a spinner, sets aria-busy and blocks clicks. The label stays visible. */
  loading?: boolean;
  /** Code only: stretches the button to the width of its container. In Figma, set the instance width to Fill container. */
  fullWidth?: boolean;
  /** Code only: native button type. HTML semantics with no visual difference. */
  type?: 'button' | 'submit' | 'reset';
  /** Button label. Text only: icons and spinners are handled by the component. */
  children: string;
  /** Called on click. Not called while disabled or loading. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

/**
 * Triggers an action. For navigation, use Link instead.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  type = 'button',
  children,
  onClick,
}: ButtonProps) {
  const blocked = disabled || loading;
  return (
    <button
      type={type}
      className={cx(styles.button, styles[variant], styles[size], fullWidth && styles.fullWidth)}
      disabled={disabled}
      aria-disabled={blocked || undefined}
      aria-busy={loading || undefined}
      onClick={blocked ? undefined : onClick}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
