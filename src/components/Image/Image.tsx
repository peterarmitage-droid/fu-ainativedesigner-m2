import { useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './Image.module.css';

export interface ImageProps {
  /** Image URL. If missing or broken, a neutral placeholder shows instead. */
  src?: string;
  /** Text alternative. Describe what matters; use "" only for purely decorative images. */
  alt: string;
  /** Aspect ratio. 3:4 fits book covers. */
  ratio?: '1:1' | '3:4' | '16:9';
  /** Corner rounding. */
  rounded?: boolean;
}

/**
 * Shows an image at a fixed aspect ratio, so layouts don't jump while it loads.
 */
export function Image({ src, alt, ratio = '3:4', rounded = true }: ImageProps) {
  const [failed, setFailed] = useState(false);
  const ratioClass = { '1:1': styles.square, '3:4': styles.portrait, '16:9': styles.wide }[ratio];
  return (
    <span className={cx(styles.frame, ratioClass, rounded && styles.rounded)}>
      {src && !failed ? (
        <img className={styles.img} src={src} alt={alt} onError={() => setFailed(true)} />
      ) : (
        <span className={styles.placeholder} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} />
      )}
    </span>
  );
}
