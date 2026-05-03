import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { KotobaEntry } from "../types";
import { getColorHex, getTextColorOn, HUE_LABELS, TONE_LABELS } from "../constants/colors";

interface Props {
  entry: KotobaEntry;
}

export const ShareCard = React.forwardRef<View, Props>(({ entry }, ref) => {
  const bg = getColorHex(entry.colorHue, entry.colorTone);
  const fg = getTextColorOn(entry.colorHue, entry.colorTone);

  return (
    <View ref={ref} collapsable={false} style={[styles.card, { backgroundColor: bg }]}>
      <View>
        <Text style={[styles.colorTag, { color: fg, opacity: 0.9 }]}>
          {HUE_LABELS[entry.colorHue]}・{TONE_LABELS[entry.colorTone]}
        </Text>
      </View>
      <View style={styles.center}>
        <Text style={[styles.text, { color: fg }]}>{entry.text}</Text>
        {entry.source ? (
          <Text style={[styles.source, { color: fg, opacity: 0.85 }]}>— {entry.source}</Text>
        ) : null}
      </View>
      <View style={styles.footer}>
        <Text style={[styles.brand, { color: fg, opacity: 0.85 }]}>ことばパレット</Text>
        <Text style={[styles.hashtag, { color: fg, opacity: 0.75 }]}>#ことばパレット</Text>
      </View>
    </View>
  );
});

ShareCard.displayName = "ShareCard";

const styles = StyleSheet.create({
  card: {
    width: 360,
    height: 640,
    padding: 32,
    borderRadius: 24,
    justifyContent: "space-between",
  },
  colorTag: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
  center: {
    flex: 1,
    justifyContent: "center",
  },
  text: {
    fontSize: 28,
    lineHeight: 40,
    fontWeight: "700",
    marginBottom: 16,
  },
  source: {
    fontSize: 16,
    fontStyle: "italic",
  },
  footer: {
    alignItems: "center",
  },
  brand: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  hashtag: {
    fontSize: 13,
  },
});
