import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Text.module.css';

export interface TextProps {
  /** Text size. sm for metadata and reason lines. */
  size?: 'sm' | 'md' | 'lg';
  /** default for body text; subtle for secondary information. */
  tone?: 'default' | 'subtle';
  /** Font weight. */
  weight?: 'regular' | 'medium' | 'semibold';
  /** Truncates after this many lines with an ellipsis. Leave empty to show everything. */
  maxLines?: number;
  /** Code only: span for inline use, p for a paragraph. HTML semantics with no visual difference. */
  as?: 'p' | 'span';
  /** The text. May include inline Links. */
  children: ReactNode;
}

/**
 * Body text. Use Heading for headings.
 */
export function Text({ size = 'md', tone = 'default', weight = 'regular', maxLines, as = 'p', children }: TextProps) {
  const Tag = as;
  return (
    <Tag
      className={cx(styles.text, styles[size], styles[tone], styles[weight], Boolean(maxLines) && styles.clamp)}
      style={maxLines ? { WebkitLineClamp: maxLines } : undefined}
    >
      {children}
    </Tag>
  );
}
