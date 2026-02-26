import type { GameDetails, GameListItem, Platform } from "../types/game";

// Em desenvolvimento, o Vite redireciona /api/* para https://www.freetogame.com
// via proxy configurado em vite.config.ts (evita CORS).
const BASE_URL = "/api";

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

// ─── Endpoints públicos ───────────────────────────────────────────────────────

/**
 * GET /api/filter?tag=mmorpg.shooter.pvp&platform=pc
 *
 * Endpoint correto para múltiplos gêneros num único request.
 * Os gêneros/tags são concatenados com ponto (".") — formato exigido pela API.
 *
 * Vantagem sobre /games?category=X: substitui N chamadas paralelas por 1.
 * Rate limit da API: 10 req/s — manter concorrência <= 10 nos detalhes.
 *
 * Ref: https://www.freetogame.com/api-doc
 */
export async function fetchGamesFilter(
  tags: string[],
  platform: Platform,
): Promise<GameListItem[]> {
  const params = new URLSearchParams();

  // Tags separadas por "." — ex: "mmorpg.shooter.pvp"
  params.set("tag", tags.join("."));

  // A API aceita "pc" | "browser" | "all"
  params.set("platform", platform);

  const url = `${BASE_URL}/filter?${params.toString()}`;
  const response = await fetch(url);

  // A API retorna 404 quando nenhum jogo corresponde aos filtros
  if (response.status === 404) return [];

  const data = await handleResponse<GameListItem[] | { status: number }>(
    response,
  );

  // Normaliza: a API pode retornar objeto de erro em vez de array
  return Array.isArray(data) ? data : [];
}

/**
 * GET /api/games?platform=pc&category=shooter&sort-by=popularity
 *
 * Listagem com filtros individuais (um gênero por vez, ou sem gênero).
 * Mantido como fallback e para usos futuros (ex: sort-by).
 *
 * Ref: https://www.freetogame.com/api-doc
 */
export async function fetchGamesList(params: {
  platform?: Platform;
  category?: string;
  sortBy?: "release-date" | "popularity" | "alphabetical" | "relevance";
}): Promise<GameListItem[]> {
  const query = new URLSearchParams();

  if (params.platform) query.set("platform", params.platform);
  if (params.category) query.set("category", params.category);
  if (params.sortBy) query.set("sort-by", params.sortBy);

  const url = `${BASE_URL}/games?${query.toString()}`;
  const response = await fetch(url);
  return handleResponse<GameListItem[]>(response);
}

/**
 * GET /api/game?id=452
 *
 * Detalhes completos de um jogo, incluindo
 * `minimum_system_requirements.memory` para validação de RAM.
 *
 * Ref: https://www.freetogame.com/api-doc
 */
export async function fetchGameDetails(id: number): Promise<GameDetails> {
  const url = `${BASE_URL}/game?id=${id}`;
  const response = await fetch(url);
  return handleResponse<GameDetails>(response);
}

// ─── Utilitário de concorrência ───────────────────────────────────────────────

/**
 * Executa tasks com no máximo `limit` chamadas simultâneas.
 * Evita sobrecarregar a API quando há muitos candidatos.
 * Resultados que rejeitam são ignorados (retorna null e é filtrado depois).
 */
export async function fetchWithConcurrencyLimit<T>(
  tasks: Array<() => Promise<T>>,
  limit: number,
): Promise<Array<T | null>> {
  const results: Array<T | null> = [];
  let index = 0;

  async function worker() {
    while (index < tasks.length) {
      const currentIndex = index++;
      try {
        results[currentIndex] = await tasks[currentIndex]();
      } catch {
        results[currentIndex] = null;
      }
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}
