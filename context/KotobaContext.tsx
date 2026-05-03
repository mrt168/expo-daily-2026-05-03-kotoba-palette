import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { KotobaEntry } from "../types";
import {
  clearEntries,
  generateId,
  loadEntries,
  loadSettings,
  saveEntries,
  saveSettings,
} from "../utils/storage";
import { SEED_ENTRIES } from "../constants/seed";

interface KotobaContextValue {
  entries: KotobaEntry[];
  hydrated: boolean;
  addKotoba: (input: Omit<KotobaEntry, "id" | "createdAt" | "updatedAt">) => Promise<KotobaEntry>;
  updateKotoba: (id: string, patch: Partial<Omit<KotobaEntry, "id">>) => Promise<void>;
  deleteKotoba: (id: string) => Promise<void>;
  resetSeed: () => Promise<void>;
  clearAll: () => Promise<void>;
  getById: (id: string) => KotobaEntry | undefined;
}

const KotobaContext = createContext<KotobaContextValue | undefined>(undefined);

export function KotobaProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<KotobaEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await loadEntries();
      const settings = await loadSettings();

      if (cancelled) return;

      if (stored && stored.length > 0) {
        setEntries(stored);
      } else if (!settings.seedDataLoaded) {
        setEntries(SEED_ENTRIES);
        await saveEntries(SEED_ENTRIES);
        await saveSettings({ ...settings, seedDataLoaded: true });
      } else {
        setEntries([]);
      }
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (next: KotobaEntry[]) => {
    setEntries(next);
    await saveEntries(next);
  }, []);

  const addKotoba = useCallback(
    async (input: Omit<KotobaEntry, "id" | "createdAt" | "updatedAt">) => {
      const now = Date.now();
      const entry: KotobaEntry = {
        ...input,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      const next = [entry, ...entries];
      await persist(next);
      return entry;
    },
    [entries, persist]
  );

  const updateKotoba = useCallback(
    async (id: string, patch: Partial<Omit<KotobaEntry, "id">>) => {
      const now = Date.now();
      const next = entries.map((e) => (e.id === id ? { ...e, ...patch, updatedAt: now } : e));
      await persist(next);
    },
    [entries, persist]
  );

  const deleteKotoba = useCallback(
    async (id: string) => {
      const next = entries.filter((e) => e.id !== id);
      await persist(next);
    },
    [entries, persist]
  );

  const resetSeed = useCallback(async () => {
    await persist(SEED_ENTRIES);
    const settings = await loadSettings();
    await saveSettings({ ...settings, seedDataLoaded: true });
  }, [persist]);

  const clearAll = useCallback(async () => {
    setEntries([]);
    await clearEntries();
  }, []);

  const getById = useCallback(
    (id: string) => entries.find((e) => e.id === id),
    [entries]
  );

  return (
    <KotobaContext.Provider
      value={{
        entries,
        hydrated,
        addKotoba,
        updateKotoba,
        deleteKotoba,
        resetSeed,
        clearAll,
        getById,
      }}
    >
      {children}
    </KotobaContext.Provider>
  );
}

export function useKotoba(): KotobaContextValue {
  const ctx = useContext(KotobaContext);
  if (!ctx) {
    throw new Error("useKotoba must be used within KotobaProvider");
  }
  return ctx;
}
