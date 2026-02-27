import { useCallback, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  fetchGamesFilter,
  fetchGamesList,
  fetchGameDetails,
  fetchWithConcurrencyLimit,
} from "../services/api";
import {
  filterByRam,
  parseRamRequirement,
  MAX_DETAIL_CANDIDATES,
  TAG_CATEGORIES,
} from "../utils/gameUtils";
import type {
  GameDetails,
  GameFilters,
  RecommendationStatus,
} from "../types/game";

// ─── Constantes ───────────────────────────────────────────────────────────────

/** Jogo exibido inicialmente (1 por vez) */
const PAGE_SIZE = 1;

/** Quantidade de jogos carregados por lote no scroll infinito */
const BATCH_SIZE = 6;

// ─── Interface pública do hook ────────────────────────────────────────────────

export interface UseGameRecommendationReturn {
  status: RecommendationStatus;
  /** Jogos atualmente exibidos */
  games: GameDetails[];
  error: string | null;
  /** Ainda há jogos no pool aguardando exibição */
  hasMore: boolean;
  recommend: (filters: GameFilters) => void;
  /** Carrega o próximo jogo do pool (substitui o atual) */
  swapRandom: () => void;
  /** Carrega o próximo lote (BATCH_SIZE jogos) do pool */
  loadNext: () => void;
}

// ─── Busca de candidatos (fora do componente para ser pura) ──────────────────

async function findCandidates(filters: GameFilters): Promise<GameDetails[]> {
  const { genres, platform, ramGB } = filters;

  const ALL_GENRES = TAG_CATEGORIES["G\u00eanero"];
  const allSelected = genres.length >= ALL_GENRES.length;

  // 1. Se todos os gêneros estão selecionados, busca todos os jogos sem filtro
  //    (o endpoint /filter usa lógica AND — exigiria que o jogo tivesse TODOS os tags)
  //    Se apenas um gênero, usa /filter normalmente.
  const allGames = allSelected
    ? await fetchGamesList({ platform })
    : await fetchGamesFilter(genres, platform);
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

  /** Pool de jogos aprovados ainda não exibidos */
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
    (filters: GameFilters) => {
      mutation.mutate(filters);
    },
    [mutation],
  );

  /** Sorteia aleatoriamente um jogo do pool e o exibe (remove do pool) */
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

  /** Carrega o próximo lote de BATCH_SIZE jogos do pool */
  const loadNext = useCallback(() => {
    const pool = poolRef.current;
    if (pool.length === 0) return;
    const next = pool.slice(0, BATCH_SIZE);
    poolRef.current = pool.slice(BATCH_SIZE);
    setGames((prev) => [...prev, ...next]);
    setHasMore(pool.slice(BATCH_SIZE).length > 0);
  }, []);

  return { status, games, error, hasMore, recommend, swapRandom, loadNext };
}
