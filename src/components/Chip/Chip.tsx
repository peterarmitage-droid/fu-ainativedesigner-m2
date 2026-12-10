import { cx } from '../../utils/cx';
import styles from './Chip.module.css';

export interface ChipProps {
  /** suggestion: a tappable starting point. filter: a toggle that narrows results. */
  variant?: 'suggestion' | 'filter';
  /** Whether a filter chip is on. Ignored for suggestion chips. */
  selected?: boolean;
  /** Chip label. Text only, short. */
  children: string;
  /** Called when the chip is pressed. */
  onClick?: () => void;
  /** Shows a remove button and calls this when it is pressed. Filter chips only. */
  onRemove?: () => void;
}

/**
 * A compact, tappable label. Suggestion chips start an action; filter chips toggle a filter.
 */
export function Chip({ variant = 'suggestion', selected = false, children, onClick, onRemove }: ChipProps) {
  const isFilter = variant === 'filter';
  return (
    <span className={cx(styles.chip, styles[variant], isFilter && selected && styles.selected)}>
      <button
        type="button"
        className={styles.label}
        aria-pressed={isFilter ? selected : undefined}
        onClick={onClick}
      >
        {children}
      </button>
      {isFilter && onRemove && (
        <button type="button" className={styles.remove} aria-label={`Remove ${children}`} onClick={onRemove}>
          ×
        </button>
      )}
    </span>
  );
}
