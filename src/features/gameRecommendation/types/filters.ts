export type Platform = "pc" | "browser" | "all";

export interface GameFilters {
  genres: string[];
  platform: Platform;
  ramGB: number;
}
