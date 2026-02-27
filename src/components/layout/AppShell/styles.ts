import styled from "styled-components";

export const Shell = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
`;

export const Header = styled.header`
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
`;

export const HeaderInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0.6rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const Logo = styled.span`
  font-size: 1.75rem;
  line-height: 1;
  flex-shrink: 0;
  color: var(--accent);
`;

export const SiteTitle = styled.h1`
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--accent);
  margin: 0;
  line-height: 1.2;
`;

export const SiteSubtitle = styled.p`
  font-size: 0.75rem;
  color: var(--text-muted);
  margin: 0;
`;

export const Footer = styled.footer`
  border-top: 1px solid var(--border);
  padding: 1.25rem 1.5rem;
  text-align: center;
  font-size: 0.8rem;
  color: var(--text-muted);

  & a {
    color: var(--accent);
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }
`;
