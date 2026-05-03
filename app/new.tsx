import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useKotoba } from "../context/KotobaContext";
import { ColorPalette } from "../components/ColorPalette";
import { ColorHue, ColorTone } from "../types";
import { THEME } from "../constants/colors";

export default function NewKotobaScreen() {
  const router = useRouter();
  const { addKotoba } = useKotoba();

  const [text, setText] = useState("");
  const [source, setSource] = useState("");
  const [memo, setMemo] = useState("");
  const [hue, setHue] = useState<ColorHue | undefined>();
  const [tone, setTone] = useState<ColorTone | undefined>();
  const [saving, setSaving] = useState(false);

  const onSave = async () => {
    if (!text.trim()) {
      Alert.alert("ことばを入力してください");
      return;
    }
    if (!hue || !tone) {
      Alert.alert("色を選んでください", "ことばに合うパレットの色を選びましょう。");
      return;
    }
    setSaving(true);
    try {
      await addKotoba({
        text: text.trim(),
        source: source.trim() || undefined,
        memo: memo.trim() || undefined,
        colorHue: hue,
        colorTone: tone,
      });
      router.back();
    } catch (e) {
      Alert.alert("保存できませんでした");
      setSaving(false);
    }
  };

  const canSave = text.trim().length > 0 && !!hue && !!tone && !saving;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: THEME.bg }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>ことば *</Text>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="心に残ったことばを書こう"
          placeholderTextColor={THEME.subtext}
          multiline
          style={[styles.input, styles.textInput]}
          testID="input-text"
        />

        <Text style={styles.label}>出典（任意）</Text>
        <TextInput
          value={source}
          onChangeText={setSource}
          placeholder="本のタイトル、人の名前など"
          placeholderTextColor={THEME.subtext}
          style={styles.input}
          testID="input-source"
        />

        <Text style={styles.label}>メモ（任意）</Text>
        <TextInput
          value={memo}
          onChangeText={setMemo}
          placeholder="出会った場面、感じたことなど"
          placeholderTextColor={THEME.subtext}
          multiline
          style={[styles.input, styles.memoInput]}
          testID="input-memo"
        />

        <Text style={styles.label}>このことばの色 *</Text>
        <Text style={styles.help}>
          色相（横）と濃さ（縦）から、ことばの印象に近い1色を選びましょう。
        </Text>
        <ColorPalette
          selectedHue={hue}
          selectedTone={tone}
          onSelect={(h, t) => {
            setHue(h);
            setTone(t);
          }}
        />

        <Pressable
          onPress={onSave}
          disabled={!canSave}
          style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
          testID="btn-save"
        >
          <Text style={styles.saveButtonText}>{saving ? "保存中…" : "ほぞんする"}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 48 },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.subtext,
    marginBottom: 6,
    marginTop: 12,
    marginLeft: 4,
  },
  help: {
    fontSize: 12,
    color: THEME.subtext,
    marginBottom: 8,
    marginLeft: 4,
    lineHeight: 16,
  },
  input: {
    backgroundColor: THEME.card,
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: THEME.text,
  },
  textInput: { minHeight: 100, textAlignVertical: "top" },
  memoInput: { minHeight: 80, textAlignVertical: "top" },
  saveButton: {
    backgroundColor: THEME.accent,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginTop: 24,
  },
  saveButtonDisabled: { opacity: 0.4 },
  saveButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
