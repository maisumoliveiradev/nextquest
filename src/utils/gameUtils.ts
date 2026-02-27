import type { GameDetails } from "../types/game";

export function parseRamRequirement(details: GameDetails): number | null {
  const memory = details.minimum_system_requirements?.memory;
  if (!memory || memory.trim() === "") return null;

  const uppered = memory.toUpperCase();

  const gbMatch = uppered.match(/(\d+(?:\.\d+)?)\s*GB/);
  if (gbMatch) {
    return parseFloat(gbMatch[1]);
  }

  const mbMatch = uppered.match(/(\d+(?:\.\d+)?)\s*MB/);
  if (mbMatch) {
    return parseFloat(mbMatch[1]) / 1024;
  }

  return null;
}

export function filterByRam(
  games: GameDetails[],
  ramGB: number,
): GameDetails[] {
  return games.filter((game) => {
    const required = parseRamRequirement(game);
    if (required === null) return true;
    return required <= ramGB;
  });
}

export function pickRandom<T>(items: T[]): T | null {
  if (items.length === 0) return null;
  const index = Math.floor(Math.random() * items.length);
  return items[index];
}

export function excludeById(
  games: GameDetails[],
  excludeId: number,
): GameDetails[] {
  return games.filter((g) => g.id !== excludeId);
}

export function deduplicateById<T extends { id: number }>(items: T[]): T[] {
  const seen = new Set<number>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export const TAG_CATEGORIES: Record<string, string[]> = {
  Gênero: [
    "mmo",
    "mmorpg",
    "shooter",
    "strategy",
    "moba",
    "battle-royale",
    "racing",
    "sports",
    "card",
    "fighting",
  ],
  Gráficos: ["3d", "2d"],
  Combate: ["pve", "pvp"],
  Jogabilidade: ["turn-based", "real-time"],
  Cenário: [
    "anime",
    "fantasy",
    "sci-fi",
    "military",
    "horror",
    "space",
    "pixel",
    "zombie",
  ],
  Tags: [
    "mmofps",
    "mmorts",
    "sandbox",
    "open-world",
    "survival",
    "action-rpg",
    "social",
    "tower-defense",
  ],
};

export const AVAILABLE_GENRES = Object.values(TAG_CATEGORIES).flat();

export const MAX_DETAIL_CANDIDATES = 48;
