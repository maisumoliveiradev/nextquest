import type { GameDetails } from "../../types/game";

export interface PlatformIconProps {
  platform: string;
}

export interface RecommendationCardProps {
  game: GameDetails;
  isFirst?: boolean;
}
