export type Workout = "pushups" | "squats" | "pullups";

export type RepLog = {
  id: string;
  workout: Workout;
  timestamp: number;
};

export const WORKOUTS: Workout[] = ["pushups", "squats", "pullups"];

export const WORKOUT_LABELS: Record<Workout, string> = {
  pushups: "Push-ups",
  squats: "Squats",
  pullups: "Pull-ups",
};

// SF Symbol names, shared by the app screens. expo-image renders these with
// the `sf:` prefix, e.g. <Image source={`sf:${WORKOUT_ICONS.pushups}`} />.
export const WORKOUT_ICONS: Record<Workout, string> = {
  pushups: "figure.strengthtraining.traditional",
  squats: "figure.cross.training",
  pullups: "figure.play",
};

// In-memory rep log. Lives for the lifetime of the JS runtime and is lost on a
// full app kill.
const logs: RepLog[] = [];

// Lightweight pub/sub so screens can react when a rep is logged.
const listeners = new Set<() => void>();
function notify() {
  for (const listener of listeners) listener();
}

function startOfToday(): number {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

function makeId(timestamp: number): string {
  return `${timestamp}-${Math.random().toString(36).slice(2, 8)}`;
}

export function addLog(workout: Workout, timestamp = Date.now()): RepLog {
  const log: RepLog = { id: makeId(timestamp), workout, timestamp };
  logs.push(log);
  notify();
  return log;
}

export function getTodayCounts(): Record<Workout, number> {
  const since = startOfToday();
  const counts: Record<Workout, number> = { pushups: 0, squats: 0, pullups: 0 };
  for (const log of logs) {
    if (log.timestamp >= since && log.workout in counts) counts[log.workout]++;
  }
  return counts;
}

export function subscribeLogs(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
