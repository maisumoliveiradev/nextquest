import { useCallback, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  fetchGamesFilter,
  fetchGamesList,
  fetchGameDetails,
  fetchWithConcurrencyLimit,
} from "../api";
import {
  filterGamesByRam,
  parseRamRequirement,
  TAG_CATEGORIES,
} from "../utils";
import {
  MAX_DETAIL_CANDIDATES,
  PAGE_SIZE,
  BATCH_SIZE,
} from "../../../shared/constants";
import type { GameDetails, RecommendationStatus } from "../types/game";
import type { GameFilters } from "../types/filters";

export interface UseGameRecommendationReturn {
  status: RecommendationStatus;
  games: GameDetails[];
  error: string | null;
  hasMore: boolean;
  recommend: (filters: GameFilters) => void;
  swapRandom: () => void;
  loadNext: () => void;
  showAll: () => void;
}

async function findCandidates(filters: GameFilters): Promise<GameDetails[]> {
  const { genres, platform, ramGB } = filters;
  const ALL_GENRES = TAG_CATEGORIES["Gênero"];
  const allSelected = genres.length >= ALL_GENRES.length;

  const allGames = allSelected
    ? await fetchGamesList({ platform })
    : await fetchGamesFilter(genres, platform);

  if (allGames.length === 0) return [];

  const shuffled = [...allGames].sort(() => Math.random() - 0.5);
  const candidates = shuffled.slice(0, MAX_DETAIL_CANDIDATES);

  const tasks = candidates.map((game) => () => fetchGameDetails(game.id));
  const detailResults = await fetchWithConcurrencyLimit(tasks, 5);

  const details = detailResults.filter((d): d is GameDetails => d !== null);
  const filtered = filterGamesByRam(details, ramGB);

  return filtered.sort((a, b) => {
    const ra = parseRamRequirement(a);
    const rb = parseRamRequirement(b);
    if (ra === null && rb === null) return 0;
    if (ra === null) return 1;
    if (rb === null) return -1;
    return rb - ra;
  });
}

export function useGameRecommendation(): UseGameRecommendationReturn {
  const [status, setStatus] = useState<RecommendationStatus>("idle");
  const [games, setGames] = useState<GameDetails[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const poolRef = useRef<GameDetails[]>([]);

  const mutation = useMutation({
    mutationFn: findCandidates,

    onMutate: () => {
      poolRef.current = [];
      setStatus("loading");
      setGames([]);
      setError(null);
      setHasMore(false);
    },

    onSuccess: (candidates) => {
      if (candidates.length === 0) {
        setStatus("empty");
        return;
      }
      const firstPage = candidates.slice(0, PAGE_SIZE);
      const rest = candidates.slice(PAGE_SIZE);
      poolRef.current = rest;
      setGames(firstPage);
      setHasMore(rest.length > 0);
      setStatus("success");
    },

    onError: (err: Error) => {
      setStatus("error");
      setError(err.message ?? "Erro desconhecido ao buscar jogos.");
    },
  });

  const recommend = useCallback(
    (filters: GameFilters) => mutation.mutate(filters),
    [mutation],
  );

  const swapRandom = useCallback(() => {
    if (poolRef.current.length === 0) return;
    const pool = poolRef.current;
    const idx = Math.floor(Math.random() * pool.length);
    const next = pool[idx];
    const remaining = pool.filter((_, i) => i !== idx);
    poolRef.current = remaining;
    setGames([next]);
    setHasMore(remaining.length > 0);
  }, []);

  const loadNext = useCallback(() => {
    const pool = poolRef.current;
    if (pool.length === 0) return;
    const next = pool.slice(0, BATCH_SIZE);
    poolRef.current = pool.slice(BATCH_SIZE);
    setGames((prev) => [...prev, ...next]);
    setHasMore(pool.slice(BATCH_SIZE).length > 0);
  }, []);

  const showAll = useCallback(() => {
    const pool = poolRef.current;
    if (pool.length === 0) return;
    poolRef.current = [];
    setGames((prev) => [...prev, ...pool]);
    setHasMore(false);
  }, []);

  return {
    status,
    games,
    error,
    hasMore,
    recommend,
    swapRandom,
    loadNext,
    showAll,
  };
}
