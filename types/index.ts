export type ColorHue =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "indigo"
  | "purple"
  | "pink";

export type ColorTone = "light" | "medium" | "dark";

export interface KotobaEntry {
  id: string;
  text: string;
  source?: string;
  memo?: string;
  colorHue: ColorHue;
  colorTone: ColorTone;
  createdAt: number;
  updatedAt: number;
}

export interface AppSettings {
  hasSeenOnboarding: boolean;
  seedDataLoaded: boolean;
}

export const ALL_HUES: ColorHue[] = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "indigo",
  "purple",
  "pink",
];

export const ALL_TONES: ColorTone[] = ["light", "medium", "dark"];
