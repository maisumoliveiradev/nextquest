// ─── Plataforma aceita pela API ───────────────────────────────────────────────
export type Platform = "pc" | "browser" | "all";

// ─── Item retornado pelo endpoint /api/games ──────────────────────────────────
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

// ─── Requisitos mínimos do sistema (presentes em alguns jogos PC) ─────────────
export interface MinimumSystemRequirements {
  os?: string;
  processor?: string;
  memory?: string; // ex: "4 GB RAM", "512 MB", "2048 MB RAM"
  graphics?: string;
  storage?: string;
}

// ─── Objeto retornado pelo endpoint /api/game?id= ─────────────────────────────
export interface GameDetails extends GameListItem {
  description: string;
  minimum_system_requirements?: MinimumSystemRequirements | null;
  screenshots: Array<{ id: number; image: string }>;
}

// ─── Filtros vindos do formulário ─────────────────────────────────────────────
export interface GameFilters {
  genres: string[];
  platform: Platform;
  ramGB: number;
}

// ─── Estado exposto pelo hook ─────────────────────────────────────────────────
export type RecommendationStatus =
  | "idle"
  | "loading"
  | "error"
  | "empty"
  | "success";
