import type { KotobaEntry } from "../types";

export function pickTodayEntry(entries: KotobaEntry[]): KotobaEntry | null {
  if (!entries || entries.length === 0) return null;
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const index = Math.abs(seed) % entries.length;
  return entries[index];
}
