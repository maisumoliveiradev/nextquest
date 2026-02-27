import type { GameDetails } from "../types/game";
import { parseRamRequirement } from "./parseRamRequirement";

export function filterGamesByRam(
  games: GameDetails[],
  ramGB: number,
): GameDetails[] {
  return games.filter((game) => {
    const required = parseRamRequirement(game);
    if (required === null) return true;
    return required <= ramGB;
  });
}
