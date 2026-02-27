import { useCallback, useEffect, useRef } from 'react';

export function useIntersectionObserver(
  onIntersect: () => void,
  options?: IntersectionObserverInit,
  enabled = true,
) {
  const ref = useRef<HTMLDivElement>(null);

  const stableCallback = useCallback(onIntersect, [onIntersect]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) stableCallback();
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [stableCallback, options, enabled]);

  return ref;
}
