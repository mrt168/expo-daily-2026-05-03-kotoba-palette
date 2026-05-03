import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ALL_HUES, ALL_TONES, ColorHue, ColorTone } from "../types";
import { COLOR_PALETTE, HUE_LABELS, THEME, TONE_LABELS } from "../constants/colors";

interface Props {
  selectedHue?: ColorHue;
  selectedTone?: ColorTone;
  onSelect: (hue: ColorHue, tone: ColorTone) => void;
}

export function ColorPalette({ selectedHue, selectedTone, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {ALL_HUES.map((hue) => (
        <View key={hue} style={styles.row}>
          <Text style={styles.rowLabel}>{HUE_LABELS[hue]}</Text>
          <View style={styles.chips}>
            {ALL_TONES.map((tone) => {
              const isSelected = selectedHue === hue && selectedTone === tone;
              return (
                <Pressable
                  key={`${hue}-${tone}`}
                  onPress={() => onSelect(hue, tone)}
                  style={[
                    styles.chip,
                    { backgroundColor: COLOR_PALETTE[hue][tone] },
                    isSelected && styles.chipSelected,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`${HUE_LABELS[hue]}系・${TONE_LABELS[tone]}`}
                  testID={`color-chip-${hue}-${tone}`}
                >
                  {isSelected ? <View style={styles.chipInner} /> : null}
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  rowLabel: {
    width: 28,
    fontSize: 13,
    color: THEME.subtext,
    fontWeight: "600",
  },
  chips: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
  },
  chip: {
    width: 56,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chipSelected: {
    borderWidth: 3,
    borderColor: THEME.accent,
  },
  chipInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
    opacity: 0.85,
  },
});
