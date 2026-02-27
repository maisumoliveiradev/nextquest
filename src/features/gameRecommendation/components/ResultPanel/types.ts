import type { RecommendationStatus, GameDetails } from "../../types/game";

export interface ResultPanelProps {
  status: RecommendationStatus;
  games: GameDetails[];
  error: string | null;
  hasMore: boolean;
  advancedOpen: boolean;
  swapRandom: () => void;
  loadNext: () => void;
  showAll: () => void;
}
