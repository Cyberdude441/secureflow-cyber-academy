import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { describe, beforeEach, test, expect } from "vitest";
import CodeReviewChallenge from "../src/components/challenges/CodeReviewChallenge";

describe("CodeReviewChallenge", () => {
  beforeEach(() => localStorage.clear());

  test("select correct line unlocks and awards XP", () => {
    const { getByText } = render(
      <CodeReviewChallenge
        id="test1"
        vulnerableCode={"line1\nvulnerable_line\nline3"}
        vulnerableLine={2}
        explanation="explain"
        rewardXP={50}
      />,
    );
    // click line number 2 button
    const lineButton = getByText("2");
    fireEvent.click(lineButton);
    const validate = getByText("Validate");
    fireEvent.click(validate);
    expect(getByText(/Correct/)).toBeTruthy();
  });
});
