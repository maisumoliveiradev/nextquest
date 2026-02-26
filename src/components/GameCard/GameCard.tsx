import type { GameDetails } from '../../types/game';
import { parseRamRequirement } from '../../utils/gameUtils';
import { strings } from '../../i18n/ptBR';
import styles from './GameCard.module.css';

// ─── Props ────────────────────────────────────────────────────────────────────

interface GameCardProps {
  game: GameDetails;
  /** Primeiro card recebe a tag "Recomendado para você" */
  isFirst?: boolean;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

// ─── Componente ───────────────────────────────────────────────────────────────

export function GameCard({ game, isFirst = false }: GameCardProps) {
  return (
    <article
      className={`${styles.card} ${isFirst ? styles.cardFeatured : ''}`}
      aria-label={game.title}
    >
      {/* Thumbnail */}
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

      {/* Corpo */}
      <div className={styles.body}>
        <h3 className={styles.title}>{game.title}</h3>

        <p className={styles.description}>{game.short_description}</p>

        {/* Metadados compactos */}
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
