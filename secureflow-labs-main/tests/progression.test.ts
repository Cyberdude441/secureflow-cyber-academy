import { describe, beforeEach, test, expect } from "vitest";
import { awardXP, deductXP, getProgress, resetProgress, completeChallenge } from "../src/lib/progression";

describe("progression engine", () => {
  beforeEach(() => {
    localStorage.clear();
    resetProgress();
  });

  test("award and deduct XP updates level", () => {
    awardXP(120);
    let p = getProgress();
    expect(p.level).toBeGreaterThanOrEqual(2);
    deductXP(50);
    p = getProgress();
    expect(p.totalXP).toBeGreaterThanOrEqual(0);
  });

  test("completeChallenge records and awards XP", () => {
    const p1 = completeChallenge("c1", "xss", 50);
    expect(p1.completedChallenges).toContain("c1");
    expect(p1.stats.xssCompleted).toBe(1);
  });
});
