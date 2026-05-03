import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import ViewShot, { captureRef } from "react-native-view-shot";
import { useKotoba } from "../../context/KotobaContext";
import { ShareCard } from "../../components/ShareCard";
import { THEME, getColorHex, getTextColorOn, HUE_LABELS, TONE_LABELS } from "../../constants/colors";

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getById, deleteKotoba } = useKotoba();
  const cardRef = useRef<View>(null);
  const [sharing, setSharing] = useState(false);

  const entry = id ? getById(id) : undefined;

  if (!entry) {
    return (
      <View style={styles.center}>
        <Text style={{ color: THEME.subtext, fontSize: 16 }}>このことばは見つかりません</Text>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>もどる</Text>
        </Pressable>
      </View>
    );
  }

  const bg = getColorHex(entry.colorHue, entry.colorTone);
  const fg = getTextColorOn(entry.colorHue, entry.colorTone);

  const onShare = async () => {
    try {
      setSharing(true);
      let uri: string | undefined;
      if (cardRef.current) {
        uri = await captureRef(cardRef.current, {
          format: "png",
          quality: 0.95,
          result: "tmpfile",
        });
      }
      await Share.share({
        message: `${entry.text}${entry.source ? ` — ${entry.source}` : ""}\n\n#ことばパレット`,
        url: uri,
      });
    } catch (e) {
      // user canceled or capture failed silently
    } finally {
      setSharing(false);
    }
  };

  const onDelete = () => {
    Alert.alert("このことばを削除しますか？", "元には戻せません。", [
      { text: "キャンセル", style: "cancel" },
      {
        text: "削除する",
        style: "destructive",
        onPress: async () => {
          await deleteKotoba(entry.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: bg }]}>
        <Text style={[styles.tag, { color: fg, opacity: 0.85 }]}>
          {HUE_LABELS[entry.colorHue]}・{TONE_LABELS[entry.colorTone]}
        </Text>
        <Text style={[styles.text, { color: fg }]}>{entry.text}</Text>
        {entry.source ? (
          <Text style={[styles.source, { color: fg, opacity: 0.85 }]}>— {entry.source}</Text>
        ) : null}
      </View>

      {entry.memo ? (
        <View style={styles.memoBox}>
          <Text style={styles.memoLabel}>メモ</Text>
          <Text style={styles.memoText}>{entry.memo}</Text>
        </View>
      ) : null}

      <Text style={styles.timestamp}>
        記録日: {new Date(entry.createdAt).toLocaleDateString("ja-JP")}
      </Text>

      <Pressable
        onPress={onShare}
        disabled={sharing}
        style={styles.shareButton}
        testID="btn-share"
      >
        {sharing ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.shareButtonText}>カードをシェアする</Text>
        )}
      </Pressable>

      <Pressable onPress={onDelete} style={styles.deleteButton} testID="btn-delete">
        <Text style={styles.deleteButtonText}>このことばを削除する</Text>
      </Pressable>

      <View style={styles.offscreen} pointerEvents="none">
        <ShareCard ref={cardRef} entry={entry} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  content: { padding: 16, paddingBottom: 64 },
  center: {
    flex: 1,
    backgroundColor: THEME.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  backBtn: { marginTop: 16, padding: 12 },
  backBtnText: { color: THEME.accent, fontSize: 15, fontWeight: "600" },
  card: {
    borderRadius: 24,
    padding: 24,
    minHeight: 240,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  tag: { fontSize: 12, fontWeight: "600", textAlign: "right", marginBottom: 8 },
  text: { fontSize: 22, lineHeight: 32, fontWeight: "700", marginVertical: 12 },
  source: { fontSize: 14, fontStyle: "italic" },
  memoBox: {
    backgroundColor: THEME.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: THEME.border,
    marginTop: 16,
  },
  memoLabel: { fontSize: 12, fontWeight: "700", color: THEME.subtext, marginBottom: 4 },
  memoText: { fontSize: 14, color: THEME.text, lineHeight: 20 },
  timestamp: {
    fontSize: 12,
    color: THEME.subtext,
    marginTop: 16,
    marginLeft: 4,
  },
  shareButton: {
    backgroundColor: THEME.accent,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginTop: 24,
  },
  shareButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  deleteButton: {
    backgroundColor: THEME.card,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FECACA",
    marginTop: 8,
  },
  deleteButtonText: { color: "#DC2626", fontSize: 14, fontWeight: "600" },
  offscreen: {
    position: "absolute",
    left: -9999,
    top: -9999,
    opacity: 0,
  },
});
