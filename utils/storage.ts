import AsyncStorage from "@react-native-async-storage/async-storage";
import type { AppSettings, KotobaEntry } from "../types";

const ENTRIES_KEY = "@kotoba-palette/entries";
const SETTINGS_KEY = "@kotoba-palette/settings";

export async function loadEntries(): Promise<KotobaEntry[] | null> {
  try {
    const raw = await AsyncStorage.getItem(ENTRIES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed as KotobaEntry[];
  } catch (e) {
    console.warn("[storage] loadEntries failed", e);
    return null;
  }
}

export async function saveEntries(entries: KotobaEntry[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  } catch (e) {
    console.warn("[storage] saveEntries failed", e);
  }
}

export async function clearEntries(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ENTRIES_KEY);
  } catch (e) {
    console.warn("[storage] clearEntries failed", e);
  }
}

export async function loadSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      return { hasSeenOnboarding: false, seedDataLoaded: false };
    }
    return JSON.parse(raw) as AppSettings;
  } catch (e) {
    return { hasSeenOnboarding: false, seedDataLoaded: false };
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn("[storage] saveSettings failed", e);
  }
}

export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
