import { Monitor, Globe, Star, ExternalLink } from 'lucide-react';
import { parseRamRequirement } from '../../utils/parseRamRequirement';
import { normalizePlatform } from '../../utils/normalizePlatform';
import { strings } from '../../../../i18n/ptBR';
import type { RecommendationCardProps, PlatformIconProps } from './types';
import type { GameDetails } from '../../types/game';
import {
  Card, ThumbnailWrapper, Thumbnail, FeaturedBadge, GenrePill,
  Body, Title, Description, Meta, MetaItem, PlayBtn,
} from './styles';

function formatRam(game: GameDetails): string {
  const ram = parseRamRequirement(game);
  if (ram === null) return '—';
  return ram < 1 ? `${Math.round(ram * 1024)} MB` : `${ram} GB`;
}

function PlatformIcon({ platform }: PlatformIconProps) {
  const normalized = normalizePlatform(platform);
  if (normalized === 'pc') return <><Monitor size={13} aria-hidden="true" /> {strings.gameCard.platformPc}</>;
  if (normalized === 'browser') return <><Globe size={13} aria-hidden="true" /> {strings.gameCard.platformBrowser}</>;
  return <>{platform}</>;
}

export function RecommendationCard({ game, isFirst = false }: RecommendationCardProps) {
  return (
    <Card $featured={isFirst} aria-label={game?.title}>
      <ThumbnailWrapper>
        <Thumbnail
          src={game?.thumbnail}
          alt={strings.gameCard.imgAlt(game?.title ?? '')}
          loading="lazy"
        />
        {isFirst && (
          <FeaturedBadge aria-label={strings.gameCard.ariaFeatured}>
            <Star size={12} aria-hidden="true" />
            {strings.gameCard.featuredBadge}
          </FeaturedBadge>
        )}
        <GenrePill>{game?.genre}</GenrePill>
      </ThumbnailWrapper>

      <Body>
        <Title>{game?.title}</Title>
        <Description>{game?.short_description}</Description>

        <Meta>
          <MetaItem>
            <dt>{strings.gameCard.metaPlatform}</dt>
            <dd><PlatformIcon platform={game?.platform ?? ''} /></dd>
          </MetaItem>
          <MetaItem>
            <dt>{strings.gameCard.metaRam}</dt>
            <dd>{formatRam(game)}</dd>
          </MetaItem>
          <MetaItem>
            <dt>{strings.gameCard.metaDev}</dt>
            <dd title={game?.developer}>{game?.developer}</dd>
          </MetaItem>
        </Meta>

        <PlayBtn
          href={game?.game_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {strings.gameCard.playBtn} <ExternalLink size={14} aria-hidden="true" />
        </PlayBtn>
      </Body>
    </Card>
  );
}
