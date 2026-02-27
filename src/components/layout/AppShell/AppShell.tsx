import { Gamepad2 } from 'lucide-react';
import { strings } from '../../../i18n/ptBR';
import type { AppShellProps } from './types';
import styles from './styles.module.css';

export function AppShell({ children }: AppShellProps) {
  return (
    <div className={styles.appShell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo} aria-hidden="true">
            <Gamepad2 size={28} strokeWidth={1.75} />
          </span>
          <div>
            <h1 className={styles.siteTitle}>{strings.app.title}</h1>
            <p className={styles.siteSubtitle}>{strings.app.subtitle}</p>
          </div>
        </div>
      </header>

      {children}

      <footer className={styles.footer}>
        <p>
          {strings.app.footer}{' '}
          <a
            href="https://www.freetogame.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            {strings.app.footerLink}
          </a>
          {strings.app.footerSuffix}
        </p>
      </footer>
    </div>
  );
}
