import { useId } from 'react';
import styles from './Switch.module.css';

export interface SwitchProps {
  /** Visible label saying what the switch turns on. */
  label: string;
  /** Whether the setting is on. */
  checked: boolean;
  /** Prevents changes. */
  disabled?: boolean;
  /** Short explanation under the label, e.g. what happens when it's off. */
  description?: string;
  /** Called with the new value. */
  onChange?: (checked: boolean) => void;
}

/**
 * Turns a setting on or off immediately. For choices that need a save step, use a checkbox in a form instead.
 */
export function Switch({ label, checked, disabled = false, description, onChange }: SwitchProps) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  return (
    <div className={styles.row}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={descriptionId}
        disabled={disabled}
        className={styles.track}
        onClick={() => onChange?.(!checked)}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>
      <div className={styles.text}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {description && (
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
