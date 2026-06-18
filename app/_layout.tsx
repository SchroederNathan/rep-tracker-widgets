import { Stack } from "expo-router";

import { theme } from "../lib/theme";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: theme.accent,
        headerShadowVisible: false,
        headerStyle: { backgroundColor: theme.background },
        headerTitleStyle: { color: theme.text },
        headerBackButtonDisplayMode: "minimal",
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="workout/[id]" options={{ title: "Workout" }} />
    </Stack>
  );
}
