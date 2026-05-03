import React, { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useKotoba } from "../../context/KotobaContext";
import { KotobaCard } from "../../components/KotobaCard";
import { EmptyState } from "../../components/EmptyState";
import { ColorFilterBar } from "../../components/ColorFilterBar";
import { ColorHue } from "../../types";
import { THEME } from "../../constants/colors";

export default function ShelfScreen() {
  const { entries, hydrated } = useKotoba();
  const router = useRouter();
  const [hueFilter, setHueFilter] = useState<ColorHue | null>(null);

  const filtered = useMemo(() => {
    const sorted = entries.slice().sort((a, b) => b.createdAt - a.createdAt);
    if (hueFilter === null) return sorted;
    return sorted.filter((e) => e.colorHue === hueFilter);
  }, [entries, hueFilter]);

  if (!hydrated) {
    return (
      <View style={styles.center}>
        <Text style={{ color: THEME.subtext }}>読み込み中…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ColorFilterBar selectedHue={hueFilter} onSelect={setHueFilter} />
      {filtered.length === 0 ? (
        <EmptyState
          title={hueFilter ? "この色のことばはまだないよ" : "言葉を集め始めよう"}
          description={
            hueFilter
              ? "別の色を選ぶか、＋ボタンで新しいことばを記録してみよう。"
              : "右下の＋ボタンで、心に残った言葉を記録できます。"
          }
        />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/detail/${item.id}`)}
              style={{ flex: 1 }}
              testID={`tile-${item.id}`}
            >
              <KotobaCard entry={item} variant="tile" />
            </Pressable>
          )}
        />
      )}

      <Pressable
        onPress={() => router.push("/new")}
        style={styles.fab}
        accessibilityLabel="あたらしいことばを追加"
        testID="fab-new"
      >
        <Text style={styles.fabText}>＋</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: THEME.bg },
  list: { padding: 16, paddingBottom: 96, gap: 12 },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: THEME.accent,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  fabText: { color: "#FFFFFF", fontSize: 28, fontWeight: "700", marginTop: -3 },
});
