import type { GameDetails } from '../../types/game';
import { parseRamRequirement } from '../../utils/gameUtils';
import { strings } from '../../i18n/ptBR';
import styles from './GameCard.module.css';

interface GameCardProps {
  game: GameDetails;
  isFirst?: boolean;
}

function formatRam(game: GameDetails): string {
  const ram = parseRamRequirement(game);
  if (ram === null) return '—';
  return ram < 1 ? `${Math.round(ram * 1024)} MB` : `${ram} GB`;
}

function platformLabel(platform: string): string {
  if (platform.toLowerCase().includes('windows')) return strings.gameCard.platformPc;
  if (platform.toLowerCase() === 'browser') return strings.gameCard.platformBrowser;
  return platform;
}

export function GameCard({ game, isFirst = false }: GameCardProps) {
  return (
    <article
      className={`${styles.card} ${isFirst ? styles.cardFeatured : ''}`}
      aria-label={game.title}
    >
      
      <div className={styles.thumbnailWrapper}>
        <img
          src={game.thumbnail}
          alt={strings.gameCard.imgAlt(game.title)}
          className={styles.thumbnail}
          loading="lazy"
        />
        {isFirst && (
          <span className={styles.featuredBadge} aria-label={strings.gameCard.ariaFeatured}>
            {strings.gameCard.featuredBadge}
          </span>
        )}
        <span className={styles.genrePill}>{game.genre}</span>
      </div>

      
      <div className={styles.body}>
        <h3 className={styles.title}>{game.title}</h3>

        <p className={styles.description}>{game.short_description}</p>

        
        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt>{strings.gameCard.metaPlatform}</dt>
            <dd>{platformLabel(game.platform)}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>{strings.gameCard.metaRam}</dt>
            <dd>{formatRam(game)}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>{strings.gameCard.metaDev}</dt>
            <dd title={game.developer}>{game.developer}</dd>
          </div>
        </dl>

        <a
          href={game.game_url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.playBtn}
        >
          {strings.gameCard.playBtn}
        </a>
      </div>
    </article>
  );
}
