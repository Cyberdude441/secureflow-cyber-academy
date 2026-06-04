export type ProgressState = {
  totalXP: number;
  level: number;
  completedChallenges: string[];
  achievements: string[];
  unlockedLabs: string[];
  streakDays: number;
  stats: {
    xssCompleted: number;
    sqliCompleted: number;
    csrfCompleted: number;
  };
};

const KEY = "secureflow_progress";

const defaultState: ProgressState = {
  totalXP: 0,
  level: 1,
  completedChallenges: [],
  achievements: [],
  unlockedLabs: [],
  streakDays: 0,
  stats: { xssCompleted: 0, sqliCompleted: 0, csrfCompleted: 0 },
};

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaultState };
    return JSON.parse(raw) as ProgressState;
  } catch (e) {
    return { ...defaultState };
  }
}

function write(s: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function getProgress(): ProgressState {
  return read();
}

export function resetProgress() {
  write({ ...defaultState });
}

export function calculateLevel(xp: number) {
  if (xp >= 1000) return 5;
  if (xp >= 500) return 4;
  if (xp >= 250) return 3;
  if (xp >= 100) return 2;
  return 1;
}

export function awardXP(amount: number) {
  const s = read();
  s.totalXP = Math.max(0, s.totalXP + amount);
  s.level = calculateLevel(s.totalXP);
  write(s);
  return s;
}

export function deductXP(amount: number) {
  const s = read();
  s.totalXP = Math.max(0, s.totalXP - amount);
  s.level = calculateLevel(s.totalXP);
  write(s);
  return s;
}

export function completeChallenge(id: string, category?: "xss" | "sqli" | "csrf", rewardXP?: number) {
  const s = read();
  if (!s.completedChallenges.includes(id)) {
    s.completedChallenges.push(id);
    if (rewardXP) s.totalXP += rewardXP;
    if (category === "xss") s.stats.xssCompleted += 1;
    if (category === "sqli") s.stats.sqliCompleted += 1;
    if (category === "csrf") s.stats.csrfCompleted += 1;
    s.level = calculateLevel(s.totalXP);
    write(s);
  }
  return s;
}

export function unlockAchievement(name: string) {
  const s = read();
  if (!s.achievements.includes(name)) {
    s.achievements.push(name);
    write(s);
  }
  return s;
}

export function unlockLab(lab: string) {
  const s = read();
  if (!s.unlockedLabs.includes(lab)) {
    s.unlockedLabs.push(lab);
    write(s);
  }
  return s;
}
