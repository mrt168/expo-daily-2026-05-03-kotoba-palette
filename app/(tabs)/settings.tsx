import React from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useKotoba } from "../../context/KotobaContext";
import { THEME } from "../../constants/colors";

export default function SettingsScreen() {
  const { entries, resetSeed, clearAll } = useKotoba();

  const onResetSeed = () => {
    Alert.alert("シードを再投入しますか？", "サンプルのことば8件を本棚に追加します。", [
      { text: "キャンセル", style: "cancel" },
      { text: "追加する", onPress: () => resetSeed() },
    ]);
  };

  const onClearAll = () => {
    Alert.alert("すべて削除しますか？", "保存されたすべてのことばが消えます。元には戻せません。", [
      { text: "キャンセル", style: "cancel" },
      {
        text: "削除する",
        style: "destructive",
        onPress: () => clearAll(),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>このアプリについて</Text>
        <View style={styles.card}>
          <Text style={styles.appName}>ことばパレット</Text>
          <Text style={styles.desc}>
            心に残ったことばを「色」で記録する、毎日のことばコレクション。
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>記録</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>保存されたことば</Text>
            <Text style={styles.rowValue}>{entries.length} 件</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>データ操作</Text>
        <Pressable onPress={onResetSeed} style={styles.button} testID="btn-reset-seed">
          <Text style={styles.buttonText}>サンプルのことばを追加する</Text>
        </Pressable>
        <Pressable onPress={onClearAll} style={[styles.button, styles.dangerButton]} testID="btn-clear-all">
          <Text style={[styles.buttonText, styles.dangerText]}>すべてのことばを削除する</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>v1.0.0 · made with ことばパレット</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  content: { padding: 16, paddingBottom: 64 },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.subtext,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  appName: { fontSize: 18, fontWeight: "700", color: THEME.text, marginBottom: 4 },
  desc: { fontSize: 14, color: THEME.subtext, lineHeight: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowLabel: { fontSize: 15, color: THEME.text },
  rowValue: { fontSize: 15, fontWeight: "700", color: THEME.accent },
  button: {
    backgroundColor: THEME.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 8,
    alignItems: "center",
  },
  buttonText: { fontSize: 15, color: THEME.text, fontWeight: "600" },
  dangerButton: { borderColor: "#FECACA" },
  dangerText: { color: "#DC2626" },
  footer: {
    textAlign: "center",
    color: THEME.subtext,
    fontSize: 12,
    marginTop: 16,
  },
});
