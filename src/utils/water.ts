export type WaterProgress = {
  percent: number;
  remaining: number;
  reached: boolean;
};

export function getWaterProgress(total: number, goal: number): WaterProgress {
  if (goal <= 0) {
    return { percent: 0, remaining: 0, reached: false };
  }

  const percent = Math.min(100, Math.floor((total / goal) * 100));
  const remaining = Math.max(0, goal - total);

  return { percent, remaining, reached: total >= goal };
}

export function nowAsHHMM(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}
