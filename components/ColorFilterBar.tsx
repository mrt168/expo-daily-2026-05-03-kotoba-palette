import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { ALL_HUES, ColorHue } from "../types";
import { COLOR_PALETTE, HUE_LABELS, THEME } from "../constants/colors";

interface Props {
  selectedHue: ColorHue | null;
  onSelect: (hue: ColorHue | null) => void;
}

export function ColorFilterBar({ selectedHue, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <Pressable
        onPress={() => onSelect(null)}
        style={[
          styles.chip,
          selectedHue === null
            ? { backgroundColor: THEME.accent }
            : { backgroundColor: THEME.card, borderWidth: 1, borderColor: THEME.border },
        ]}
        testID="filter-all"
      >
        <Text
          style={[
            styles.chipText,
            { color: selectedHue === null ? "#FFFFFF" : THEME.text },
          ]}
        >
          すべて
        </Text>
      </Pressable>
      {ALL_HUES.map((hue) => {
        const isActive = selectedHue === hue;
        return (
          <Pressable
            key={hue}
            onPress={() => onSelect(hue)}
            style={[
              styles.chip,
              {
                backgroundColor: isActive
                  ? COLOR_PALETTE[hue].dark
                  : COLOR_PALETTE[hue].light,
                borderWidth: 1,
                borderColor: isActive ? COLOR_PALETTE[hue].dark : THEME.border,
              },
            ]}
            testID={`filter-${hue}`}
          >
            <Text
              style={[
                styles.chipText,
                { color: isActive ? "#FFFFFF" : THEME.text },
              ]}
            >
              {HUE_LABELS[hue]}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 56,
    alignItems: "center",
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
