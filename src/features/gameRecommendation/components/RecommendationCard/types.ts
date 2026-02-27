import type { GameDetails } from "../../types/game";

export interface RecommendationCardProps {
  game: GameDetails;
  isFirst?: boolean;
}
