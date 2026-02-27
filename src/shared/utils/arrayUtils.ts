export function excludeById<T extends { id: number }>(
  items: T[],
  excludeId: number,
): T[] {
  return items.filter((item) => item.id !== excludeId);
}

export function deduplicateById<T extends { id: number }>(items: T[]): T[] {
  const seen = new Set<number>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
