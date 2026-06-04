import { describe, beforeEach, test, expect } from "vitest";
import { addCapture, getCaptures, removeCapture, clearCaptures } from "../src/lib/attackerCapture";

describe("attackerCapture", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("add and get capture", () => {
    addCapture({ victim: "v1", sourceLab: "Stored XSS", payload: "p", capturedValue: "session=1" });
    const list = getCaptures();
    expect(list.length).toBe(1);
    expect(list[0].victim).toBe("v1");
  });

  test("remove capture and clear", () => {
    const c = addCapture({ victim: "v2", sourceLab: "DOM XSS", payload: "p2", capturedValue: "s2" });
    expect(getCaptures().length).toBe(1);
    removeCapture(c.id);
    expect(getCaptures().length).toBe(0);
    addCapture({ victim: "v3", sourceLab: "A", payload: "x", capturedValue: "v" });
    clearCaptures();
    expect(getCaptures().length).toBe(0);
  });
});
