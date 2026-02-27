import { Gamepad2 } from 'lucide-react';
import { strings } from '../../../i18n/ptBR';
import styles from '../styles.module.css';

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
