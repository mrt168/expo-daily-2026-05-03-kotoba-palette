import React, { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link, useRouter } from "expo-router";
import { useKotoba } from "../../context/KotobaContext";
import { KotobaCard } from "../../components/KotobaCard";
import { EmptyState } from "../../components/EmptyState";
import { THEME } from "../../constants/colors";
import { pickTodayEntry } from "../../utils/pickToday";

export default function HomeScreen() {
  const { entries, hydrated } = useKotoba();
  const router = useRouter();

  const today = useMemo(() => pickTodayEntry(entries), [entries]);
  const recent = useMemo(
    () =>
      entries
        .slice()
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 3),
    [entries]
  );

  if (!hydrated) {
    return (
      <View style={styles.center}>
        <Text style={{ color: THEME.subtext }}>読み込み中…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.h2}>きょうのことば</Text>
        {today ? (
          <Pressable onPress={() => router.push(`/detail/${today.id}`)} testID="today-card">
            <KotobaCard entry={today} variant="hero" />
          </Pressable>
        ) : (
          <EmptyState />
        )}

        {recent.length > 0 ? (
          <>
            <Text style={[styles.h2, { marginTop: 32 }]}>さいきんのことば</Text>
            {recent.map((e) => (
              <Pressable key={e.id} onPress={() => router.push(`/detail/${e.id}`)}>
                <KotobaCard entry={e} variant="list" />
              </Pressable>
            ))}
            <Link href="/(tabs)/shelf" asChild>
              <Pressable style={styles.shelfLink}>
                <Text style={styles.shelfLinkText}>ことばの本棚をひらく →</Text>
              </Pressable>
            </Link>
          </>
        ) : null}
      </ScrollView>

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
  scroll: { padding: 16, paddingBottom: 96 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: THEME.bg },
  h2: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME.subtext,
    marginBottom: 8,
    marginLeft: 4,
  },
  shelfLink: {
    alignItems: "center",
    paddingVertical: 16,
    marginTop: 8,
  },
  shelfLinkText: {
    color: THEME.accent,
    fontSize: 15,
    fontWeight: "600",
  },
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
