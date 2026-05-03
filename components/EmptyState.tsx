import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { THEME } from "../constants/colors";

interface Props {
  title?: string;
  description?: string;
}

export function EmptyState({ title = "言葉を集め始めよう", description = "右下の＋ボタンで、心に残った言葉を記録できます。" }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: THEME.text,
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    color: THEME.subtext,
    textAlign: "center",
    lineHeight: 20,
  },
});
