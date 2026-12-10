import { cx } from '../../utils/cx';
import styles from './Skeleton.module.css';

export interface SkeletonProps {
  /** Shape of the placeholder. card matches Card with an image and two text lines. */
  shape?: 'text' | 'card' | 'circle';
  /** Number of text lines (shape="text" only). */
  lines?: number;
}

/**
 * A placeholder in the shape of content that is still loading. Hidden from screen readers: pair it with a status line that says what is happening.
 */
export function Skeleton({ shape = 'text', lines = 2 }: SkeletonProps) {
  if (shape === 'circle') return <span className={cx(styles.block, styles.circle)} aria-hidden="true" />;
  if (shape === 'card') {
    return (
      <div className={styles.card} aria-hidden="true">
        <span className={cx(styles.block, styles.image)} />
        <span className={cx(styles.block, styles.line)} />
        <span className={cx(styles.block, styles.line, styles.short)} />
      </div>
    );
  }
  return (
    <div className={styles.text} aria-hidden="true">
      {Array.from({ length: Math.max(1, lines) }, (_, i) => (
        <span key={i} className={cx(styles.block, styles.line, i === lines - 1 && lines > 1 && styles.short)} />
      ))}
    </div>
  );
}
