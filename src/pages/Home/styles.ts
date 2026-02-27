import styled from "styled-components";

export const Content = styled.div<{ $withSidebar?: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: ${({ $withSidebar }) => ($withSidebar ? "row" : "column")};
  max-width: ${({ $withSidebar }) =>
    $withSidebar ? "100%" : "var(--max-width)"};
  width: 100%;
  margin: ${({ $withSidebar }) => ($withSidebar ? "0" : "0 auto")};
  align-items: ${({ $withSidebar }) =>
    $withSidebar ? "flex-start" : "stretch"};

  @media (max-width: 768px) {
    flex-direction: column;
  }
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
