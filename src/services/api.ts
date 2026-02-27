import type { GameDetails, GameListItem, Platform } from "../types/game";

const BASE_URL = "/api";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchGamesFilter(
  tags: string[],
  platform: Platform,
): Promise<GameListItem[]> {
  const params = new URLSearchParams();

  params.set("tag", tags.join("."));

  params.set("platform", platform);

  const url = `${BASE_URL}/filter?${params.toString()}`;
  const response = await fetch(url);

  if (response.status === 404) return [];

  const data = await handleResponse<GameListItem[] | { status: number }>(
    response,
  );

  return Array.isArray(data) ? data : [];
}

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

export async function fetchGameDetails(id: number): Promise<GameDetails> {
  const url = `${BASE_URL}/game?id=${id}`;
  const response = await fetch(url);
  return handleResponse<GameDetails>(response);
}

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
