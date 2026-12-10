import { useId, type ChangeEvent } from 'react';
import { cx } from '../../utils/cx';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  /** Visible label. */
  label: string;
  /** The choices. Keep the list short; use a search field for long lists. */
  options: SelectOption[];
  /** Selected value (controlled). */
  value?: string;
  /** Helper text under the field. */
  hint?: string;
  /** Error message. Marks the field invalid. */
  error?: string;
  /** Prevents changes. */
  disabled?: boolean;
  /** Called with the new value. */
  onChange?: (value: string) => void;
}

/**
 * Picks one value from a short list. Uses the native select, so keyboard and screen reader behavior come from the browser.
 */
export function Select({ label, options, value, hint, error, disabled = false, onChange }: SelectProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.control}>
        <select
          id={id}
          className={cx(styles.select, error && styles.invalid)}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => onChange?.(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className={styles.chevron} aria-hidden="true">
          ▾
        </span>
      </div>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
