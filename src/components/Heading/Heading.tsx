import { createElement } from 'react';
import styles from './Heading.module.css';

export interface HeadingProps {
  /** Heading level, from 1 (page title) to 4. Sets both the HTML level and the text style. Don't skip levels. */
  level?: 1 | 2 | 3 | 4;
  /** Heading text. */
  children: string;
}

/**
 * A section heading. The level carries meaning for screen readers, so choose it by structure, not by size.
 */
export function Heading({ level = 2, children }: HeadingProps) {
  return createElement(`h${level}`, { className: styles[`h${level}`] }, children);
}
