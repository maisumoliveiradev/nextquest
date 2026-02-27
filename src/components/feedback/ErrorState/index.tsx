import { AlertTriangle } from 'lucide-react';
import { strings } from '../../../i18n/ptBR';
import styles from '../styles.module.css';

export interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className={styles.wrapper} role="alert">
      <AlertTriangle className={styles.icon} size={48} strokeWidth={1.5} aria-hidden="true" />
      <p className={styles.message}>{strings.states.error.message}</p>
      <p className={styles.hint}>{message}</p>
      <p className={styles.hint}>{strings.states.error.hint}</p>
    </div>
  );
}
