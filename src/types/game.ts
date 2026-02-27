export type Platform = "pc" | "browser" | "all";

export interface GameListItem {
  id: number;
  title: string;
  thumbnail: string;
  short_description: string;
  game_url: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
  freetogame_profile_url: string;
}

export interface MinimumSystemRequirements {
  os?: string;
  processor?: string;
  memory?: string; // ex: "4 GB RAM", "512 MB", "2048 MB RAM"
  graphics?: string;
  storage?: string;
}

export interface GameDetails extends GameListItem {
  description: string;
  minimum_system_requirements?: MinimumSystemRequirements | null;
  screenshots: Array<{ id: number; image: string }>;
}

export interface GameFilters {
  genres: string[];
  platform: Platform;
  ramGB: number;
}

export type RecommendationStatus =
  | "idle"
  | "loading"
  | "error"
  | "empty"
  | "success";
