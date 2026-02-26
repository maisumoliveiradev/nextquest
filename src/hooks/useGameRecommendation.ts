import { useCallback, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  fetchGamesFilter,
  fetchGameDetails,
  fetchWithConcurrencyLimit,
} from "../services/api";
import {
  filterByRam,
  parseRamRequirement,
  MAX_DETAIL_CANDIDATES,
} from "../utils/gameUtils";
import type {
  GameDetails,
  GameFilters,
  RecommendationStatus,
} from "../types/game";

// ─── Constantes ───────────────────────────────────────────────────────────────

/** Jogos exibidos por página / carregamento via scroll */
const PAGE_SIZE = 9;

// ─── Interface pública do hook ────────────────────────────────────────────────

export interface UseGameRecommendationReturn {
  status: RecommendationStatus;
  /** Jogos atualmente exibidos (acumula a cada loadMore) */
  games: GameDetails[];
  error: string | null;
  /** Ainda há jogos no pool aguardando exibição */
  hasMore: boolean;
  /** Verdadeiro durante o breve delay do loadMore (mini-loading no footer) */
  isLoadingMore: boolean;
  recommend: (filters: GameFilters) => void;
  /** Carrega a próxima página de 8 jogos do pool em memória */
  loadMore: () => void;
}

// ─── Busca de candidatos (fora do componente para ser pura) ──────────────────

async function findCandidates(filters: GameFilters): Promise<GameDetails[]> {
  const { genres, platform, ramGB } = filters;

  // 1. Single request via /filter?tag=a.b.c (endpoint oficial FreeToGame)
  const allGames = await fetchGamesFilter(genres, platform);
  if (allGames.length === 0) return [];

  // 2. Embaralha para variedade e limita candidatos (rate limit: 10 req/s → 5)
  const shuffled = [...allGames].sort(() => Math.random() - 0.5);
  const candidates = shuffled.slice(0, MAX_DETAIL_CANDIDATES);

  // 3. Busca detalhes com concorrência limitada para obter minimum_system_requirements
  const tasks = candidates.map((game) => () => fetchGameDetails(game.id));
  const detailResults = await fetchWithConcurrencyLimit(tasks, 5);

  // 4. Remove nulos (falhas individuais não abortam o fluxo)
  const details = detailResults.filter((d): d is GameDetails => d !== null);

  // 5. Filtra por RAM — null = sem info → inclui como compatível
  const filtered = filterByRam(details, ramGB);

  // 6. Ordena do maior consumo de RAM para o menor (sem info vai para o final)
  return filtered.sort((a, b) => {
    const ra = parseRamRequirement(a);
    const rb = parseRamRequirement(b);
    if (ra === null && rb === null) return 0;
    if (ra === null) return 1;
    if (rb === null) return -1;
    return rb - ra;
  });
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useGameRecommendation(): UseGameRecommendationReturn {
  const [status, setStatus] = useState<RecommendationStatus>("idle");
  const [games, setGames] = useState<GameDetails[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  /** Pool de jogos aprovados ainda não exibidos */
  const poolRef = useRef<GameDetails[]>([]);
  /** Guard para evitar loadMore concorrente */
  const loadingMoreRef = useRef(false);

  const mutation = useMutation({
    mutationFn: findCandidates,

    onMutate: () => {
      poolRef.current = [];
      setStatus("loading");
      setGames([]);
      setError(null);
      setHasMore(false);
      setIsLoadingMore(false);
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
    (filters: GameFilters) => {
      mutation.mutate(filters);
    },
    [mutation],
  );

  const loadMore = useCallback(() => {
    if (loadingMoreRef.current || poolRef.current.length === 0) return;

    loadingMoreRef.current = true;
    setIsLoadingMore(true);

    // Breve delay para que o spinner seja visível antes de renderizar os cards
    setTimeout(() => {
      const pool = poolRef.current;
      const nextPage = pool.slice(0, PAGE_SIZE);
      const rest = pool.slice(PAGE_SIZE);
      poolRef.current = rest;

      setGames((prev) => [...prev, ...nextPage]);
      setHasMore(rest.length > 0);
      setIsLoadingMore(false);
      loadingMoreRef.current = false;
    }, 350);
  }, []);

  return { status, games, error, hasMore, isLoadingMore, recommend, loadMore };
}
