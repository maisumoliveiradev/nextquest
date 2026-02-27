import styled from "styled-components";

export const Main = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  max-width: var(--max-width);
  width: 100%;
  margin: 0 auto;
`;

export const ResultArea = styled.main`
  flex: 1;
  padding: 2rem 1.5rem;
  min-height: 400px;

  @media (max-width: 768px) {
    padding: 1.25rem 1rem;
    width: 100%;
  }
`;
