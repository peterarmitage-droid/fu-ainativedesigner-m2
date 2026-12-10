import { useId, type ChangeEvent } from 'react';
import { cx } from '../../utils/cx';
import styles from './TextField.module.css';

export interface TextFieldProps {
  /** Visible label. Required: placeholders are not labels. */
  label: string;
  /** Helper text under the field. */
  hint?: string;
  /** Error message. When set, the field is marked invalid and the message is announced. */
  error?: string;
  /** Current value (controlled). */
  value?: string;
  /** Code only: example text shown when empty. Never the only instruction. In Figma, show it as the value in subtle text. */
  placeholder?: string;
  /** Prevents editing. */
  disabled?: boolean;
  /** Field height. */
  size?: 'sm' | 'md';
  /** Code only: input type. No visual difference. */
  type?: 'text' | 'email' | 'search';
  /** Called with the new value. */
  onChange?: (value: string) => void;
}

/**
 * A single-line text input with a visible label, optional hint and error message.
 */
export function TextField({
  label,
  hint,
  error,
  value,
  placeholder,
  disabled = false,
  size = 'md',
  type = 'text',
  onChange,
}: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={cx(styles.input, styles[size], error && styles.invalid)}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange?.(event.target.value)}
      />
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
