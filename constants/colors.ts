import type { ColorHue, ColorTone } from "../types";

export const COLOR_PALETTE: Record<ColorHue, Record<ColorTone, string>> = {
  red:    { light: "#FFD9D9", medium: "#F08080", dark: "#B23A48" },
  orange: { light: "#FFE4C7", medium: "#F4A261", dark: "#C25E20" },
  yellow: { light: "#FFF6C7", medium: "#F4D35E", dark: "#C7980D" },
  green:  { light: "#D9F0D5", medium: "#88B377", dark: "#3F7038" },
  blue:   { light: "#D5E5F0", medium: "#6BA8C9", dark: "#2E5979" },
  indigo: { light: "#DCDCEF", medium: "#6F7AB6", dark: "#2D3866" },
  purple: { light: "#E5D9F0", medium: "#9B7BB7", dark: "#5B4B8A" },
  pink:   { light: "#FBE0EE", medium: "#E58FB5", dark: "#B5527E" },
};

export const HUE_LABELS: Record<ColorHue, string> = {
  red: "赤",
  orange: "橙",
  yellow: "黄",
  green: "緑",
  blue: "青",
  indigo: "藍",
  purple: "紫",
  pink: "桃",
};

export const TONE_LABELS: Record<ColorTone, string> = {
  light: "淡",
  medium: "中",
  dark: "濃",
};

export const THEME = {
  bg: "#FAF7F2",
  card: "#FFFFFF",
  text: "#2D2A26",
  subtext: "#6F6A63",
  border: "#E8E2D4",
  accent: "#5B4B8A",
  accentSoft: "#E5D9F0",
  danger: "#B23A48",
};

export function getColorHex(hue: ColorHue, tone: ColorTone): string {
  return COLOR_PALETTE[hue][tone];
}

export function getTextColorOn(hue: ColorHue, tone: ColorTone): string {
  if (tone === "dark") return "#FFFFFF";
  if (hue === "yellow") return "#2D2A26";
  return tone === "light" ? "#2D2A26" : "#FFFFFF";
}
