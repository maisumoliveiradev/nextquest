import type { GameDetails } from '../../types/game';
import { parseRamRequirement } from '../../utils/gameUtils';
import styles from './RecommendationCard.module.css';

// ─── Props ────────────────────────────────────────────────────────────────────

interface RecommendationCardProps {
  game: GameDetails;
  hasMore: boolean;
  onRecommendAnother: () => void;
}

// ─── Helpers de apresentação (fora do JSX) ────────────────────────────────────

function formatRam(game: GameDetails): string {
  const ram = parseRamRequirement(game);
  if (ram === null) return '—';
  return ram < 1 ? `${Math.round(ram * 1024)} MB` : `${ram} GB`;
}

function platformLabel(platform: string): string {
  if (platform.toLowerCase().includes('windows')) return '🖥 PC';
  if (platform.toLowerCase() === 'browser') return '🌐 Navegador';
  return platform;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export function RecommendationCard({
  game,
  hasMore,
  onRecommendAnother,
}: RecommendationCardProps) {
  return (
    <article className={styles.card} aria-label={`Jogo recomendado: ${game.title}`}>
      {/* Thumbnail */}
      <div className={styles.thumbnailWrapper}>
        <img
          src={game.thumbnail}
          alt={`Capa de ${game.title}`}
          className={styles.thumbnail}
          loading="lazy"
        />
        <span className={styles.badge}>Recomendado para você</span>
      </div>

      {/* Conteúdo */}
      <div className={styles.content}>
        <h2 className={styles.title}>{game.title}</h2>

        <ul className={styles.metaList}>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Gênero</span>
            <span className={styles.metaValue}>{game.genre}</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Plataforma</span>
            <span className={styles.metaValue}>{platformLabel(game.platform)}</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>RAM mínima</span>
            <span className={styles.metaValue}>{formatRam(game)}</span>
          </li>
          <li className={styles.metaItem}>
            <span className={styles.metaLabel}>Desenvolvedor</span>
            <span className={styles.metaValue}>{game.developer}</span>
          </li>
        </ul>

        <p className={styles.description}>{game.short_description}</p>

        <div className={styles.actions}>
          <a
            href={game.game_url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.playBtn}
          >
            Jogar agora →
          </a>

          {hasMore ? (
            <button
              type="button"
              className={styles.anotherBtn}
              onClick={onRecommendAnother}
            >
              🎲 Recomendar outro
            </button>
          ) : (
            <p className={styles.noMore}>
              Sem mais candidatos com esses filtros.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
