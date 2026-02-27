import type { GameDetails, RecommendationStatus } from "../../types/game";
import type { GameFilters } from "../../types/filters";

export interface UseGameRecommendationReturn {
  status: RecommendationStatus;
  games: GameDetails[];
  error: string | null;
  hasMore: boolean;
  recommend: (filters: GameFilters) => void;
  swapRandom: () => void;
  loadNext: () => void;
  showAll: () => void;
  reset: () => void;
}
