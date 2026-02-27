import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 80%, 100% {
    transform: scale(0.7);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
`;

export const Wrapper = styled.div`
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
`;

export const Icon = styled.span`
  color: var(--text-muted);
`;

export const Message = styled.p`
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
`;

export const Hint = styled.p`
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin: 0;
  max-width: 36ch;
  line-height: 1.5;
`;

export const LoadingPulse = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;

  & span {
    display: inline-block;
    width: 0.9rem;
    height: 0.9rem;
    border-radius: 50%;
    background: var(--accent);
    animation: ${pulse} 1.2s ease-in-out infinite;
  }

  & span:nth-child(2) {
    animation-delay: 0.2s;
  }

  & span:nth-child(3) {
    animation-delay: 0.4s;
  }
`;

export const TipsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  & li {
    font-size: 0.875rem;
    color: var(--text-secondary);
    padding: 0.3rem 0.9rem;
    border-radius: 999px;
    background: var(--bg);
    border: 1px solid var(--border);
  }
`;
