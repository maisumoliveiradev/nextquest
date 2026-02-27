import styled from "styled-components";

export const Card = styled.article<{ $featured?: boolean }>`
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid
    ${({ $featured }) => ($featured ? "var(--accent)" : "var(--border)")};
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;
  container-type: inline-size;
  ${({ $featured }) =>
    $featured &&
    `box-shadow: 0 0 0 1px var(--accent), var(--shadow-md);`}

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  }
`;

export const ThumbnailWrapper = styled.div`
  position: relative;
  aspect-ratio: 16 / 7;
  overflow: hidden;
  background: var(--bg);
  flex-shrink: 0;
`;

export const Thumbnail = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

export const FeaturedBadge = styled.span`
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: var(--accent);
  color: #060e1a;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.25rem 0.55rem;
  border-radius: 999px;
  letter-spacing: 0.02em;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
`;

export const GenrePill = styled.span`
  position: absolute;
  bottom: 0.5rem;
  right: 0.5rem;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  letter-spacing: 0.03em;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem 1rem;
  flex: 1;
`;

export const Title = styled.h3`
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const Description = styled.p`
  font-size: 0.78rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`;

export const Meta = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 0.75rem;
  margin: 0;
  padding: 0.5rem 0.75rem;
  background: var(--bg);
  border-radius: var(--radius-sm);
`;

export const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;

  & dt {
    font-size: 0.6rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--text-muted);
    white-space: nowrap;
  }

  & dd {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 120px;
  }
`;

export const PlayBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  justify-content: center;
  text-align: center;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #060e1a;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition:
    background 0.15s,
    transform 0.1s;
  margin-top: auto;

  &:hover {
    background: var(--accent-hover);
    transform: translateY(-1px);
  }
`;
