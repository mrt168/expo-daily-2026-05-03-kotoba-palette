import "react-native-gesture-handler";
import React from "react";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { KotobaProvider } from "../context/KotobaContext";
import { THEME } from "../constants/colors";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KotobaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: THEME.bg },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="new"
            options={{
              presentation: "modal",
              headerShown: true,
              title: "あたらしいことば",
              headerStyle: { backgroundColor: THEME.bg },
              headerTitleStyle: { color: THEME.text },
            }}
          />
          <Stack.Screen
            name="detail/[id]"
            options={{
              presentation: "modal",
              headerShown: true,
              title: "ことばの詳細",
              headerStyle: { backgroundColor: THEME.bg },
              headerTitleStyle: { color: THEME.text },
            }}
          />
        </Stack>
      </KotobaProvider>
    </GestureHandlerRootView>
  );
}
