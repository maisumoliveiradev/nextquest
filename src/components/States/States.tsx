import { AlertTriangle, Gamepad2 } from 'lucide-react';
import { strings } from '../../i18n/ptBR';
import styles from './States.module.css';

export function LoadingState() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.loadingPulse} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className={styles.message}>{strings.states.loading.message}</p>
      <p className={styles.hint}>{strings.states.loading.hint}</p>
    </div>
  );
}

interface ErrorStateProps {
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

export function EmptyState() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <Gamepad2 className={styles.icon} size={48} strokeWidth={1.5} aria-hidden="true" />
      <p className={styles.message}>{strings.states.empty.message}</p>
      <p className={styles.hint}>{strings.states.empty.hint}</p>
      <ul className={styles.tips}>
        {strings.states.empty.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
