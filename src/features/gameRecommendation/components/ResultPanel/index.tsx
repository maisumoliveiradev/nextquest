import { ChevronLeft, ChevronUp, Settings, Shuffle, ListPlus } from 'lucide-react';
import { LoadingState } from '../../../../components/feedback/LoadingState';
import { EmptyState } from '../../../../components/feedback/EmptyState';
import { ErrorState } from '../../../../components/feedback/ErrorState';
import { RecommendationCard } from '../RecommendationCard';
import { strings } from '../../../../i18n/ptBR';
import { useInfiniteScroll } from './hooks';
import type { ResultPanelProps } from './types';
import styles from './styles.module.css';

export function ResultPanel({
  status,
  games,
  error,
  hasMore,
  advancedOpen,
  swapRandom,
  loadNext,
  showAll,
}: ResultPanelProps) {
  const { sentinelRef, loadingMore } = useInfiniteScroll(
    hasMore,
    loadNext,
    games.length > 1,
  );

  return (
    <>
      {status === 'idle' && (
        <div className={styles.idlePrompt}>
          <span className={styles.idleIcon} aria-hidden="true">
            {advancedOpen ? (
              <>
                <span className={styles.idleIconDesktop}>
                  <ChevronLeft size={36} strokeWidth={1.5} />
                </span>
                <span className={styles.idleIconMobile}>
                  <ChevronUp size={36} strokeWidth={1.5} />
                </span>
              </>
            ) : (
              <Settings size={36} strokeWidth={1.5} />
            )}
          </span>
          <p>{advancedOpen ? strings.idle.withPanel : strings.idle.withoutPanel}</p>
        </div>
      )}

      {status === 'loading' && <LoadingState />}
      {status === 'error' && (
        <ErrorState message={error ?? strings.validation.unknownError} />
      )}
      {status === 'empty' && <EmptyState />}

      {status === 'success' && games.length > 0 && (
        <section aria-label={strings.app.ariaResults}>
          {games.length === 1 ? (
            <>
              <div className={styles.singleResult}>
                <RecommendationCard game={games[0]} isFirst />
              </div>

              {hasMore ? (
                <div className={styles.singleActions}>
                  <button
                    type="button"
                    className={styles.btnRandom}
                    onClick={swapRandom}
                  >
                    <Shuffle size={16} aria-hidden="true" />
                    {strings.results.swapRandom}
                  </button>

                  <button
                    type="button"
                    className={styles.btnShowAll}
                    onClick={showAll}
                  >
                    <ListPlus size={16} aria-hidden="true" />
                    {strings.results.showAll}
                  </button>

                  <button
                    type="button"
                    className={styles.btnShowMore}
                    onClick={loadNext}
                  >
                    {strings.results.showMore}
                  </button>
                </div>
              ) : (
                <p className={styles.endMessage}>
                  {strings.results.endSingular(games.length)}
                </p>
              )}
            </>
          ) : (
            <>
              <div className={styles.gameGrid}>
                {games.map((game, i) => (
                  <RecommendationCard key={game.id} game={game} isFirst={i === 0} />
                ))}
              </div>

              <div ref={sentinelRef} className={styles.scrollSentinel}>
                {loadingMore && (
                  <div className={styles.loadingMore} aria-live="polite">
                    <span className={styles.spinner} aria-hidden="true" />
                    {strings.results.loadingMore}
                  </div>
                )}
              </div>

              {hasMore && !loadingMore && (
                <div className={styles.showAllRow}>
                  <button
                    type="button"
                    className={styles.btnShowAll}
                    onClick={showAll}
                  >
                    <ListPlus size={16} aria-hidden="true" />
                    {strings.results.showAll}
                  </button>
                </div>
              )}

              {!hasMore && !loadingMore && (
                <p className={styles.endMessage}>
                  {games.length === 1
                    ? strings.results.endSingular(games.length)
                    : strings.results.endPlural(games.length)}
                </p>
              )}
            </>
          )}
        </section>
      )}
    </>
  );
}
