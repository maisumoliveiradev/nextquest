import type { GameDetails } from "../types/game";

export function parseRamRequirement(details: GameDetails): number | null {
  const memory = details.minimum_system_requirements?.memory;
  if (!memory || memory.trim() === "") return null;

  const uppered = memory.toUpperCase();

  const gbMatch = uppered.match(/(\d+(?:\.\d+)?)\s*GB/);
  if (gbMatch) return parseFloat(gbMatch[1]);

  const mbMatch = uppered.match(/(\d+(?:\.\d+)?)\s*MB/);
  if (mbMatch) return parseFloat(mbMatch[1]) / 1024;

  return null;
}
