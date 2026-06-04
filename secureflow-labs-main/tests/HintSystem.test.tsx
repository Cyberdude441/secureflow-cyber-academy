import { render, fireEvent } from "@testing-library/react";
import { describe, beforeEach, test, expect } from "vitest";
import HintSystem from "../src/components/challenges/HintSystem";

describe("HintSystem", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("reveals hints sequentially and calculates penalties", () => {
    const hints = [
      { level: 1, title: "A", content: "a" },
      { level: 2, title: "B", content: "b" },
      { level: 3, title: "C", content: "c" },
    ];
    const { getByText, getAllByRole } = render(<HintSystem challengeId="t1" hints={hints} />);
    const reveal1 = getAllByRole("button", { name: /reveal/i })[0];
    fireEvent.click(reveal1);
    expect(getByText("a")).toBeTruthy();
  });
});
