import type { GameDetails } from "../types/game";

// ─── RAM parsing ──────────────────────────────────────────────────────────────

/**
 * Extrai a RAM mínima (em GB) a partir do campo `memory` dos requisitos.
 *
 * Exemplos aceitos:
 *   "4 GB RAM"   → 4
 *   "512 MB"     → 0.5
 *   "2048 MB RAM"→ 2
 *   "8GB"        → 8
 *
 * Retorna `null` quando:
 *   - O jogo é de navegador (não tem system requirements)
 *   - O campo memory está ausente ou vazio
 *   - O formato é desconhecido
 *
 * Estratégia para jogos sem requisito de RAM:
 *   tratados como "compatíveis" (incluídos na lista de candidatos).
 *   Isso privilegia jogos browser-only e indiesgames sem ficha técnica.
 *   O README documenta essa decisão.
 */
export function parseRamRequirement(details: GameDetails): number | null {
  const memory = details.minimum_system_requirements?.memory;
  if (!memory || memory.trim() === "") return null;

  const uppered = memory.toUpperCase();

  // Tenta capturar GB primeiro (ex: "4 GB", "4GB", "4 GB RAM")
  const gbMatch = uppered.match(/(\d+(?:\.\d+)?)\s*GB/);
  if (gbMatch) {
    return parseFloat(gbMatch[1]);
  }

  // Depois tenta MB (ex: "512 MB", "2048 MB RAM")
  const mbMatch = uppered.match(/(\d+(?:\.\d+)?)\s*MB/);
  if (mbMatch) {
    return parseFloat(mbMatch[1]) / 1024;
  }

  return null;
}

// ─── Filtragem por RAM ────────────────────────────────────────────────────────

/**
 * Retorna apenas os jogos cujo requisito mínimo de RAM é <= ramGB.
 * Jogos sem informação de RAM (null) são INCLUÍDOS.
 */
export function filterByRam(
  games: GameDetails[],
  ramGB: number,
): GameDetails[] {
  return games.filter((game) => {
    const required = parseRamRequirement(game);
    // sem info → inclui (estratégia documentada no README)
    if (required === null) return true;
    return required <= ramGB;
  });
}

// ─── Seleção aleatória ────────────────────────────────────────────────────────

/**
 * Retorna um elemento aleatório da lista.
 * Retorna `null` se a lista estiver vazia.
 */
export function pickRandom<T>(items: T[]): T | null {
  if (items.length === 0) return null;
  const index = Math.floor(Math.random() * items.length);
  return items[index];
}

/**
 * Remove um elemento específico de uma lista (por referência / id).
 * Usado no "recomendar outro" para evitar repetir o mesmo jogo.
 */
export function excludeById(
  games: GameDetails[],
  excludeId: number,
): GameDetails[] {
  return games.filter((g) => g.id !== excludeId);
}

// ─── Deduplicação ─────────────────────────────────────────────────────────────

/**
 * Remove jogos duplicados por ID (quando múltiplos gêneros retornam o mesmo jogo).
 */
export function deduplicateById<T extends { id: number }>(items: T[]): T[] {
  const seen = new Set<number>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

// ─── Tags agrupadas por categoria (espelha o Advanced Search do FreeToGame) ──

/**
 * Todas as tags aceitas pelo endpoint /filter da FreeToGame API,
 * organizadas em grupos semânticos para exibição na UI.
 */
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

/** Lista plana de todas as tags (mantida para compatibilidade) */
export const AVAILABLE_GENRES = Object.values(TAG_CATEGORIES).flat();

// Máximo de candidatos buscados nos detalhes (limita chamadas na API)
// 48 → até 6 páginas de 8 jogos com margem após filtro de RAM
export const MAX_DETAIL_CANDIDATES = 48;
