export const INITIAL_ACHIEVEMENTS = [
  "First Steps",
  "XSS Apprentice",
  "SQL Detective",
  "Stored XSS Hunter",
  "CSRF Analyst",
  "Code Reviewer",
  "Security Student",
];

const KEY = "secureflow_achievements";

export function getUnlocked() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [] as string[];
    return JSON.parse(raw) as string[];
  } catch (e) {
    return [];
  }
}

export function unlock(name: string) {
  const list = getUnlocked();
  if (!list.includes(name)) {
    list.push(name);
    localStorage.setItem(KEY, JSON.stringify(list));
  }
  return list;
}

export function clearAchievements() {
  localStorage.removeItem(KEY);
}
