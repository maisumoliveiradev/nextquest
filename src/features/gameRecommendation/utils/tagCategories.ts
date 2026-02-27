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

export const AVAILABLE_GENRES = Object.values(TAG_CATEGORIES).flat();
