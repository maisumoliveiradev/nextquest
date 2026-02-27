import { ChevronLeft, ChevronUp, Settings, Shuffle, ListPlus } from 'lucide-react';
import { LoadingState } from '../../../../components/feedback/LoadingState';
import { EmptyState } from '../../../../components/feedback/EmptyState';
import { ErrorState } from '../../../../components/feedback/ErrorState';
import { RecommendationCard } from '../RecommendationCard';
import { strings } from '../../../../i18n/ptBR';
import { useInfiniteScroll } from './hooks';
import type { ResultPanelProps } from './types';
import {
  IdlePrompt, IdleIcon, IdleIconDesktop, IdleIconMobile,
  GameGrid, SingleResult, SingleActions,
  BtnRandom, BtnShowAll, BtnShowMore,
  ShowAllRow, EndMessage, ScrollSentinel, LoadingMore, Spinner,
} from './styles';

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
        <IdlePrompt>
          <IdleIcon aria-hidden="true">
            {advancedOpen ? (
              <>
                <IdleIconDesktop>
                  <ChevronLeft size={36} strokeWidth={1.5} />
                </IdleIconDesktop>
                <IdleIconMobile>
                  <ChevronUp size={36} strokeWidth={1.5} />
                </IdleIconMobile>
              </>
            ) : (
              <Settings size={36} strokeWidth={1.5} />
            )}
          </IdleIcon>
          <p>{advancedOpen ? strings.idle.withPanel : strings.idle.withoutPanel}</p>
        </IdlePrompt>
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
              <SingleResult>
                <RecommendationCard game={games[0]} isFirst />
              </SingleResult>

              {hasMore ? (
                <SingleActions>
                  <BtnRandom type="button" onClick={swapRandom}>
                    <Shuffle size={16} aria-hidden="true" />
                    {strings.results.swapRandom}
                  </BtnRandom>

                  <BtnShowAll type="button" onClick={showAll}>
                    <ListPlus size={16} aria-hidden="true" />
                    {strings.results.showAll}
                  </BtnShowAll>

                  <BtnShowMore type="button" onClick={loadNext}>
                    {strings.results.showMore}
                  </BtnShowMore>
                </SingleActions>
              ) : (
                <EndMessage>{strings.results.endSingular(games.length)}</EndMessage>
              )}
            </>
          ) : (
            <>
              <GameGrid>
                {games.map((game, i) => (
                  <RecommendationCard key={game.id} game={game} isFirst={i === 0} />
                ))}
              </GameGrid>

              <ScrollSentinel ref={sentinelRef}>
                {loadingMore && (
                  <LoadingMore aria-live="polite">
                    <Spinner aria-hidden="true" />
                    {strings.results.loadingMore}
                  </LoadingMore>
                )}
              </ScrollSentinel>

              {hasMore && !loadingMore && (
                <ShowAllRow>
                  <BtnShowAll type="button" onClick={showAll}>
                    <ListPlus size={16} aria-hidden="true" />
                    {strings.results.showAll}
                  </BtnShowAll>
                </ShowAllRow>
              )}

              {!hasMore && !loadingMore && (
                <EndMessage>
                  {games.length === 1
                    ? strings.results.endSingular(games.length)
                    : strings.results.endPlural(games.length)}
                </EndMessage>
              )}
            </>
          )}
        </section>
      )}
    </>
  );
}
