import React from "react";
import { Tabs } from "expo-router";
import { Text } from "react-native";
import { THEME } from "../../constants/colors";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: THEME.bg },
        headerTitleStyle: { color: THEME.text, fontWeight: "700" },
        tabBarStyle: { backgroundColor: THEME.card, borderTopColor: THEME.border },
        tabBarActiveTintColor: THEME.accent,
        tabBarInactiveTintColor: THEME.subtext,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "きょう",
          tabBarLabel: "きょう",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>◆</Text>,
        }}
      />
      <Tabs.Screen
        name="shelf"
        options={{
          title: "ことばの本棚",
          tabBarLabel: "本棚",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>▦</Text>,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "設定",
          tabBarLabel: "設定",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>⚙</Text>,
        }}
      />
    </Tabs>
  );
}
