import { strings } from '../../i18n/ptBR';
import styles from './States.module.css';

// ─── Loading ──────────────────────────────────────────────────────────────────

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

// ─── Error ────────────────────────────────────────────────────────────────────

interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className={styles.wrapper} role="alert">
      <span className={styles.icon} aria-hidden="true">⚠️</span>
      <p className={styles.message}>{strings.states.error.message}</p>
      <p className={styles.hint}>{message}</p>
      <p className={styles.hint}>{strings.states.error.hint}</p>
    </div>
  );
}

// ─── Empty ────────────────────────────────────────────────────────────────────

export function EmptyState() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.icon} aria-hidden="true">🕹️</span>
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
