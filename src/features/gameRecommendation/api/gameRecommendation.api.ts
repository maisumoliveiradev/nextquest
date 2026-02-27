import {
  BASE_URL,
  handleResponse,
  fetchWithConcurrencyLimit,
} from "../../../services/http/client";
import type { GameListItem, GameDetails } from "../types/game";
import type { Platform } from "../types/filters";

export async function fetchGamesFilter(
  tags: string[],
  platform: Platform,
): Promise<GameListItem[]> {
  const params = new URLSearchParams();
  params.set("tag", tags.join("."));
  params.set("platform", platform);

  const response = await fetch(`${BASE_URL}/filter?${params.toString()}`);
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

  const response = await fetch(`${BASE_URL}/games?${query.toString()}`);
  return handleResponse<GameListItem[]>(response);
}

export async function fetchGameDetails(id: number): Promise<GameDetails> {
  const response = await fetch(`${BASE_URL}/game?id=${id}`);
  return handleResponse<GameDetails>(response);
}

export { fetchWithConcurrencyLimit };
