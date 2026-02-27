import { strings } from '../../../i18n/ptBR';
import styles from '../styles.module.css';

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
