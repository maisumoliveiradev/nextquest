import { Gamepad2 } from 'lucide-react';
import { strings } from '../../../i18n/ptBR';
import type { AppShellProps } from './types';
import { Shell, Header, HeaderInner, Logo, SiteTitle, SiteSubtitle, Footer } from './styles';

export function AppShell({ children }: AppShellProps) {
  return (
    <Shell>
      <Header>
        <HeaderInner>
          <Logo aria-hidden="true">
            <Gamepad2 size={28} strokeWidth={1.75} />
          </Logo>
          <div>
            <SiteTitle>{strings.app.title}</SiteTitle>
            <SiteSubtitle>{strings.app.subtitle}</SiteSubtitle>
          </div>
        </HeaderInner>
      </Header>

      {children}

      <Footer>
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
      </Footer>
    </Shell>
  );
}
