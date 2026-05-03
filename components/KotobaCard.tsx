import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { KotobaEntry } from "../types";
import { getColorHex, getTextColorOn, HUE_LABELS, TONE_LABELS } from "../constants/colors";

type Variant = "hero" | "tile" | "list";

interface Props {
  entry: KotobaEntry;
  variant?: Variant;
  onPress?: () => void;
  testID?: string;
}

export function KotobaCard({ entry, variant = "tile", onPress, testID }: Props) {
  const bg = getColorHex(entry.colorHue, entry.colorTone);
  const fg = getTextColorOn(entry.colorHue, entry.colorTone);
  const containerStyle =
    variant === "hero" ? styles.hero : variant === "list" ? styles.listItem : styles.tile;
  const textStyle =
    variant === "hero" ? styles.heroText : variant === "list" ? styles.listText : styles.tileText;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        containerStyle,
        { backgroundColor: bg, opacity: pressed ? 0.9 : 1 },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`言葉カード: ${entry.text}`}
      testID={testID}
    >
      <View style={styles.tagRow}>
        <Text style={[styles.tagText, { color: fg, opacity: 0.85 }]}>
          {HUE_LABELS[entry.colorHue]}・{TONE_LABELS[entry.colorTone]}
        </Text>
      </View>
      <Text
        style={[textStyle, { color: fg }]}
        numberOfLines={variant === "tile" ? 4 : variant === "list" ? 2 : 0}
      >
        {entry.text}
      </Text>
      {entry.source ? (
        <Text style={[styles.source, { color: fg, opacity: 0.85 }]}>— {entry.source}</Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: "100%",
    minHeight: 220,
    borderRadius: 24,
    padding: 24,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  tile: {
    flex: 1,
    margin: 6,
    minHeight: 140,
    borderRadius: 16,
    padding: 14,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  listItem: {
    width: 200,
    marginRight: 12,
    minHeight: 140,
    borderRadius: 16,
    padding: 14,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tagRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  tagText: {
    fontSize: 11,
    fontWeight: "600",
  },
  heroText: {
    fontSize: 22,
    lineHeight: 32,
    fontWeight: "700",
    marginVertical: 12,
  },
  tileText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    marginVertical: 6,
  },
  listText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    marginVertical: 6,
  },
  source: {
    fontSize: 11,
    fontStyle: "italic",
  },
});
