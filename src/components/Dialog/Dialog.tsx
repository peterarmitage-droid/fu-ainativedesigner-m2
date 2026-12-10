import { useEffect, useId, useRef, type ReactNode } from 'react';
import styles from './Dialog.module.css';

export interface DialogProps {
  /** Code only: whether the dialog is open. In Figma, the component shows the open dialog. */
  open: boolean;
  /** Short title, announced when the dialog opens. */
  title: string;
  /** Confirmation message. Text only: the Dialog confirms a decision, it doesn't hold forms. */
  children: string;
  /** Buttons, primary last. Usually one Button variant="primary" and one variant="secondary". */
  actions: ReactNode;
  /** Called when the user presses Escape or the backdrop. */
  onClose?: () => void;
}

/**
 * A modal confirmation. Traps focus, closes on Escape and returns focus to where it was.
 */
export function Dialog({ open, title, children, actions, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal?.();
    if (!open && dialog.open) dialog.close?.();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose?.();
      }}
    >
      <div className={styles.content}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <p className={styles.message}>{children}</p>
        <div className={styles.actions}>{actions}</div>
      </div>
    </dialog>
  );
}
