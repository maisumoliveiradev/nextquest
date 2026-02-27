export function normalizePlatform(
  platform: string,
): "pc" | "browser" | "other" {
  if (platform?.toLowerCase().includes("windows")) return "pc";
  if (platform?.toLowerCase() === "browser") return "browser";
  return "other";
}
