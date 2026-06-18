import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";

import {
  WORKOUTS,
  WORKOUT_ICONS,
  WORKOUT_LABELS,
  getTodayCounts,
  subscribeLogs,
} from "../lib/store";
import { theme } from "../lib/theme";

function buzz(style: Haptics.ImpactFeedbackStyle) {
  if (process.env.EXPO_OS === "ios") Haptics.impactAsync(style);
}

export default function Index() {
  const router = useRouter();
  const [counts, setCounts] = useState(getTodayCounts);

  useEffect(
    () =>
      subscribeLogs(() => {
        setCounts(getTodayCounts());
      }),
    [],
  );

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 20, gap: 12, paddingBottom: 40 }}
    >
      {WORKOUTS.map((workout) => (
        <Pressable
          key={workout}
          onPress={() => router.push(`/workout/${workout}`)}
          onLongPress={() => buzz(Haptics.ImpactFeedbackStyle.Light)}
          style={({ pressed }) => ({
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
            backgroundColor: theme.surface,
            borderRadius: 20,
            borderCurve: "continuous",
            paddingVertical: 22,
            paddingHorizontal: 22,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Image
            source={`sf:${WORKOUT_ICONS[workout]}`}
            style={{ width: 40, height: 36 }}
            tintColor={theme.accent}
          />
          <Text
            style={{
              flex: 1,
              fontSize: 22,
              fontWeight: "700",
              color: theme.text,
            }}
          >
            {WORKOUT_LABELS[workout]}
          </Text>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: theme.textMuted,
              fontVariant: ["tabular-nums"],
            }}
          >
            {counts[workout]}
          </Text>
          <Image
            source="sf:chevron.right"
            style={{ width: 11, height: 16 }}
            tintColor={theme.textMuted}
          />
        </Pressable>
      ))}
    </ScrollView>
  );
}
