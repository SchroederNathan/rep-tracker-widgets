import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
    >
      <Stack.Screen
        name="index"
        options={{ title: "Workouts", headerLargeTitleEnabled: true }}
      />
      <Stack.Screen name="workout/[id]" options={{ headerShown: true, headerBackButtonDisplayMode: "minimal", headerTransparent: true }} />
    </Stack>
  );
}