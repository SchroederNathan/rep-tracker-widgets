import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import {
  WORKOUTS,
  WORKOUT_ICONS,
  WORKOUT_LABELS,
  addLog,
  getTodayCounts,
  subscribeLogs,
  type Workout,
} from "../../lib/store";
import { theme } from "../../lib/theme";

function buzz() {
  if (process.env.EXPO_OS === "ios") {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }
}

export default function WorkoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const workout = WORKOUTS.includes(id as Workout)
    ? (id as Workout)
    : undefined;

  const [count, setCount] = useState(
    () => (workout ? getTodayCounts()[workout] : 0)
  );

  useEffect(() => {
    return subscribeLogs(() => {
      if (workout) setCount(getTodayCounts()[workout]);
    });
  }, [workout]);

  if (!workout) {
    return (
      <View style={{ flex: 1, alignItems: "center", paddingTop: 64 }}>
        <Stack.Screen options={{ title: "Workout" }} />
        <Text style={{ fontSize: 16, color: theme.textMuted }}>
          Unknown workout.
        </Text>
      </View>
    );
  }

  const label = WORKOUT_LABELS[workout];

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 8, alignItems: "center" }}>
      <Stack.Screen options={{ title: label }} />
      <View
        style={{
          width: 96,
          height: 96,
          borderRadius: 48,
          backgroundColor: theme.accentSoft,
          alignItems: "center",
          justifyContent: "center",
          marginTop: 24,
        }}
      >
        <Image
          source={`sf:${WORKOUT_ICONS[workout]}`}
          style={{ width: 44, height: 40 }}
          tintColor={theme.accent}
        />
      </View>

      <Text
        selectable
        style={{
          fontSize: 64,
          fontWeight: "700",
          color: theme.text,
          fontVariant: ["tabular-nums"],
          paddingTop: 8,
        }}
      >
        {count}
      </Text>
      <Text style={{ fontSize: 16, color: theme.textMuted }}>
        reps today
      </Text>

      <View style={{ width: "100%", gap: 12, paddingTop: 28 }}>
        <Pressable
          onPress={() => {
            addLog(workout);
            buzz();
          }}
          style={({ pressed }) => ({
            alignItems: "center",
            backgroundColor: theme.accent,
            borderRadius: 16,
            borderCurve: "continuous",
            paddingVertical: 18,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text style={{ fontSize: 20, fontWeight: "700", color: "#fff" }}>
            +1 rep
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
