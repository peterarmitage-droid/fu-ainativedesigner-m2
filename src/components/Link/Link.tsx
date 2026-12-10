import type { MouseEventHandler } from 'react';
import { cx } from '../../utils/cx';
import styles from './Link.module.css';

export interface LinkProps {
  /** Code only: destination URL. In Figma, use a prototype connection. */
  href: string;
  /** inline: inside running text. standalone: on its own, e.g. "See all suggestions". */
  variant?: 'inline' | 'standalone';
  /** Link text. Describe the destination; never "click here". */
  children: string;
  /** Called on click, e.g. for prototype navigation. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/**
 * Navigates somewhere. For actions that change something, use Button instead.
 */
export function Link({ href, variant = 'inline', children, onClick }: LinkProps) {
  return (
    <a href={href} className={cx(styles.link, styles[variant])} onClick={onClick}>
      {children}
      {variant === 'standalone' && <span aria-hidden="true"> →</span>}
    </a>
  );
}
