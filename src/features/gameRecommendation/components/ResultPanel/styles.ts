import styled, { keyframes } from "styled-components";

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
`;

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const IdlePrompt = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: 360px;
  text-align: center;
  color: var(--text-muted);
  font-size: 1rem;
  max-width: 34ch;
  margin: 0 auto;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const IdleIcon = styled.span`
  color: var(--text-muted);
  animation: ${float} 3s ease-in-out infinite;
`;

export const IdleIconDesktop = styled.span`
  display: inline;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const IdleIconMobile = styled.span`
  display: none;

  @media (max-width: 768px) {
    display: inline;
  }
`;

export const GameGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(256px, 1fr));
  gap: 1.25rem;

  @media (max-width: 768px) {
    gap: 0.85rem;
  }
`;

export const SingleResult = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
  padding-bottom: 120px;
`;

export const SingleActions = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.5rem 1.1rem;
  background: var(--surface);
  border-top: 1px solid var(--border);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.2);
  z-index: 8;
`;

export const BtnRandom = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1.4rem;
  border-radius: 8px;
  border: none;
  background: var(--accent);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    opacity 0.15s,
    transform 0.1s;
  width: 100%;
  max-width: 520px;
  justify-content: center;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  &:active {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const BtnShowAll = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 1.4rem;
  border-radius: 8px;
  border: 1px solid var(--accent);
  background: transparent;
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.15s,
    transform 0.1s;
  width: 100%;
  max-width: 520px;
  justify-content: center;

  &:hover {
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const BtnShowMore = styled.button`
  background: none;
  border: none;
  padding: 0.3rem 0.5rem;
  color: var(--text-muted);
  font-size: 0.82rem;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color 0.15s;
  text-align: center;

  &:hover {
    color: var(--accent);
  }
`;

export const ShowAllRow = styled.div`
  display: flex;
  justify-content: center;
  padding: 0.5rem 0 1rem;
`;

export const EndMessage = styled.p`
  text-align: center;
  padding: 1.5rem 0 0.5rem;
  color: var(--text-muted);
  font-size: 0.82rem;
`;

export const ScrollSentinel = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem 0 1rem;
  min-height: 60px;
`;

export const LoadingMore = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--text-muted);
  font-size: 0.88rem;
`;

export const Spinner = styled.span`
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  flex-shrink: 0;
`;
