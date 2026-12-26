export const SAMPLE_STORAGE_KEY = "diyasi-sample-list-v1";
export const SAMPLE_LIMIT = 20;

export function parseSampleIds(raw: string, approvedIds: readonly string[]): string[] {
  try {
    const saved: unknown = JSON.parse(raw);
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.filter((id): id is string => typeof id === "string" && approvedIds.includes(id)))].slice(0, SAMPLE_LIMIT);
  } catch { return []; }
}

export function mergeSamples(current: string[], requested: string[], approved: string[]) {
  if (!requested.every(id => approved.includes(id))) return null;
  const merged = [...new Set([...current, ...requested])];
  return merged.length > SAMPLE_LIMIT ? null : merged;
}

// The inquiry accepts at most seven digits per selected style. Keep allocation
// notes in the local CSV, never in the URL or persistent selection storage.
export function quotePieces(ids: string[], planned: Record<string, string>) {
  const result: Record<string, string> = {};
  for (const id of ids) {
    const value = planned[id];
    if (!value) continue;
    if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 9999999) return null;
    result[id] = String(Number(value));
  }
  return result;
}
