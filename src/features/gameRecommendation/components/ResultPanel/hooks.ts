import { useCallback, useState } from 'react';
import { useIntersectionObserver } from '../../../../shared/hooks';

export function useInfiniteScroll(
  hasMore: boolean,
  loadNext: () => void,
  enabled: boolean,
) {
  const [loadingMore, setLoadingMore] = useState(false);

  const handleLoadNext = useCallback(() => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      loadNext();
      setLoadingMore(false);
    }, 400);
  }, [hasMore, loadingMore, loadNext]);

  const sentinelRef = useIntersectionObserver(
    handleLoadNext,
    { rootMargin: '200px' },
    enabled,
  );

  return { sentinelRef, loadingMore };
}
