import styled, { css, keyframes } from "styled-components";

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Panel = styled.aside`
  width: 220px;
  flex-shrink: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  animation: ${slideIn} 0.22s ease;
  overflow-y: auto;
  max-height: calc(100vh - 56px - 60px);
  position: sticky;
  top: calc(56px + 60px);
  align-self: flex-start;

  @media (max-width: 768px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border);
    max-height: 40vh;
    position: static;
    animation: ${slideDown} 0.22s ease;
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  padding: 0.8rem 1rem 0.75rem;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  background: var(--surface);
  z-index: 1;
`;

export const PanelTitle = styled.h2`
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
`;

export const ClearBtn = styled.button<{ $hidden?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--danger);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.2rem 0.4rem;
  border-radius: var(--radius-sm);
  transition: background 0.15s;
  white-space: nowrap;
  visibility: ${({ $hidden }) => ($hidden ? "hidden" : "visible")};
  pointer-events: ${({ $hidden }) => ($hidden ? "none" : "auto")};

  &:hover {
    background: rgba(255, 82, 82, 0.12);
  }
`;

export const Groups = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0 1rem;
`;

export const Group = styled.div`
  padding: 0.75rem 1rem 0.5rem;
  border-bottom: 1px solid var(--border);

  &:last-child {
    border-bottom: none;
  }
`;

export const GroupTitle = styled.h3`
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin: 0 0 0.5rem;
`;

export const TagList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
`;

export const Checkmark = styled.span`
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  border-radius: 3px;
  border: 1.5px solid var(--border);
  background: var(--bg);
  flex-shrink: 0;
  transition: all 0.12s;
`;

export const TagLabel = styled.label<{ $checked?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.4rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.85rem;
  color: ${({ $checked }) =>
    $checked ? "var(--text-primary)" : "var(--text-secondary)"};
  font-weight: ${({ $checked }) => ($checked ? "600" : "normal")};
  transition:
    background 0.12s,
    color 0.12s;
  user-select: none;

  &:hover {
    background: var(--bg);
    color: var(--text-primary);
  }

  ${({ $checked }) =>
    $checked &&
    css`
      ${Checkmark} {
        background: var(--accent);
        border-color: var(--accent);

        &::after {
          content: "";
          display: block;
          width: 5px;
          height: 3px;
          border-left: 1.5px solid #060e1a;
          border-bottom: 1.5px solid #060e1a;
          transform: translateY(-1px) rotate(-45deg);
        }
      }
    `}
`;

export const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;
