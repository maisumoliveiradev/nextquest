import styled, { css, keyframes } from "styled-components";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const dropdownIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Bar = styled.form`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem 1rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0.75rem 1.5rem;
  position: sticky;
  top: 56px;
  z-index: 9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  @media (max-width: 640px) {
    padding: 0.75rem 1rem;
    gap: 0.5rem;
    top: 50px;
    justify-content: flex-start;
  }
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const GroupLabel = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--text-muted);
  white-space: nowrap;
`;

export const PlatformTabs = styled.div`
  display: flex;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
`;

export const PlatformTab = styled.button<{ $active?: boolean }>`
  padding: 0.35rem 0.85rem;
  background: ${({ $active }) => ($active ? "var(--accent)" : "transparent")};
  border: none;
  border-right: 1.5px solid var(--border);
  color: ${({ $active }) => ($active ? "#060e1a" : "var(--text-secondary)")};
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 0.15s,
    color 0.15s;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--accent-hover)" : "var(--bg)"};
    color: ${({ $active }) => ($active ? "#060e1a" : "var(--text-primary)")};
  }
`;

export const RamWrapper = styled.div`
  position: relative;
`;

export const RamInput = styled.input<{ $hasError?: boolean }>`
  width: 120px;
  padding: 0.35rem 0.7rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid
    ${({ $hasError }) => ($hasError ? "var(--danger)" : "var(--border)")};
  background: var(--bg);
  color: var(--text-primary);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: ${({ $hasError }) =>
      $hasError ? "var(--danger)" : "var(--accent)"};
  }

  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const Divider = styled.span`
  display: block;
  width: 1px;
  height: 36px;
  background: var(--border);
  flex-shrink: 0;
  margin-top: 1rem;

  @media (max-width: 640px) {
    display: none;
  }
`;

export const AdvancedBtn = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 1rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid
    ${({ $active }) => ($active ? "var(--accent)" : "var(--border)")};
  background: ${({ $active }) => ($active ? "var(--accent)" : "transparent")};
  color: ${({ $active }) => ($active ? "#060e1a" : "var(--text-secondary)")};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s;
  margin-top: 1rem;

  &:hover {
    border-color: ${({ $active }) =>
      $active ? "var(--accent-hover)" : "var(--accent)"};
    background: ${({ $active }) =>
      $active ? "var(--accent-hover)" : "transparent"};
    color: ${({ $active }) => ($active ? "#060e1a" : "var(--accent)")};
  }
`;

export const AdvancedIcon = styled.svg`
  width: 1.1rem;
  height: 1.1rem;
  flex-shrink: 0;
`;

export const Badge = styled.span<{ $inActive?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.2rem;
  height: 1.2rem;
  padding: 0 0.3rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  line-height: 1;
  background: ${({ $inActive }) =>
    $inActive ? "var(--accent)" : "rgba(255, 255, 255, 0.25)"};
  color: ${({ $inActive }) => ($inActive ? "#060e1a" : "inherit")};
`;

export const FieldError = styled.p`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.75rem;
  color: var(--danger);
  margin: 0;
  white-space: nowrap;
  margin-top: 0.2rem;
`;

export const FieldErrorHidden = styled.p`
  font-size: 0.75rem;
  margin: 0;
  margin-top: 0.2rem;
  visibility: hidden;
  pointer-events: none;
  user-select: none;
`;

export const Spacer = styled.span`
  flex: 1;

  @media (max-width: 640px) {
    display: none;
  }
`;

export const BtnGroup = styled.div`
  position: relative;
  margin-top: 1rem;

  @media (max-width: 640px) {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
`;

export const SubmitBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.4rem;
  border-radius: var(--radius-sm);
  border: none;
  background: var(--accent);
  color: #060e1a;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 0.15s,
    transform 0.1s;

  &:hover:not(:disabled) {
    background: var(--accent-hover);
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
`;

export const ResetBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 1.1rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  position: absolute;
  left: calc(100% + 0.5rem);
  top: 50%;
  transform: translateY(-50%);
  transition:
    border-color 0.15s,
    color 0.15s;

  &:hover {
    border-color: var(--text-secondary);
    color: var(--text-primary);
  }

  @media (max-width: 640px) {
    position: static;
    transform: none;
    width: 100%;
    justify-content: center;
  }
`;

export const Spinner = styled.span`
  display: inline-block;
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid rgba(6, 14, 26, 0.35);
  border-top-color: #060e1a;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

export const GenreDropdownWrapper = styled.div`
  position: relative;
`;

export const GenreDropdownTrigger = styled.button<{
  $open?: boolean;
  $hasError?: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.75rem;
  min-width: 14rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid
    ${({ $hasError, $open }) =>
      $hasError ? "var(--danger)" : $open ? "var(--accent)" : "var(--border)"};
  background: var(--bg);
  color: var(--text-primary);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
  text-align: left;
  box-shadow: ${({ $open }) =>
    $open ? "0 0 0 3px rgba(0, 230, 118, 0.18)" : "none"};

  &:hover {
    border-color: var(--accent);
  }
`;

export const GenreDropdownLabel = styled.span`
  flex: 1;
`;

export const Chevron = styled.svg<{ $open?: boolean }>`
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  color: var(--text-muted);
  transition: transform 0.2s;
  transform: ${({ $open }) => ($open ? "rotate(180deg)" : "none")};
`;

export const GenreBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.2rem;
  height: 1.2rem;
  padding: 0 0.3rem;
  border-radius: 999px;
  background: var(--accent);
  color: #060e1a;
  font-size: 0.7rem;
  font-weight: 800;
  line-height: 1;
`;

export const GenreDropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 100%;
  max-height: 300px;
  overflow-y: auto;
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-md);
  z-index: 50;
  padding: 0.4rem 0;
  animation: ${dropdownIn} 0.12s ease;
`;

export const GenreCheckmark = styled.span`
  display: grid;
  place-items: center;
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  border: 2px solid var(--border);
  border-radius: 3px;
  transition: all 0.12s;
`;

export const GenreOption = styled.label<{
  $checked?: boolean;
  $selectAll?: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 1rem;
  cursor: pointer;
  font-size: 0.875rem;
  color: ${({ $checked }) =>
    $checked ? "var(--accent)" : "var(--text-secondary)"};
  font-weight: ${({ $checked }) => ($checked ? "600" : "normal")};
  transition: background 0.1s;

  ${({ $selectAll }) =>
    $selectAll &&
    css`
      border-bottom: 1px solid var(--border);
      margin-bottom: 0.25rem;
      font-weight: 600;
    `}

  &:hover {
    background: var(--bg);
    color: ${({ $checked }) =>
      $checked ? "var(--accent)" : "var(--text-primary)"};
  }

  ${({ $checked }) =>
    $checked &&
    css`
      ${GenreCheckmark} {
        background: var(--accent);
        border-color: var(--accent);

        &::after {
          content: "";
          display: block;
          width: 0.35rem;
          height: 0.6rem;
          border: 2px solid #060e1a;
          border-top: none;
          border-left: none;
          transform: rotate(45deg) translate(-1px, -1px);
        }
      }
    `}
`;

export const SrOnly = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
`;

export const ClearGenresBtn = styled.button`
  display: block;
  width: calc(100% - 2rem);
  margin: 0.4rem 1rem 0;
  padding: 0.35rem 0;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8rem;
  cursor: pointer;
  text-align: center;
  transition: all 0.15s;

  &:hover {
    border-color: var(--danger);
    color: var(--danger);
  }
`;
