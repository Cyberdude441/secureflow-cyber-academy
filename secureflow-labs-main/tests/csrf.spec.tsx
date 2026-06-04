import { render, screen, fireEvent } from "@testing-library/react";
import { describe, beforeEach, test, expect } from "vitest";
import CsrfBasic from "../src/routes/labs/csrf/basic";
import CsrfDeletePost from "../src/routes/labs/csrf/delete-post";

describe("CSRF labs", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("basic email update persists local state", () => {
    render(<CsrfBasic />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "victim@demo.test" } });
    fireEvent.click(screen.getByRole("button", { name: /update/i }));
    expect(localStorage.getItem("sf_profile_email")).toBe("victim@demo.test");
  });

  test("attacker page simulates a cross-site state change", () => {
    render(<CsrfDeletePost />);
    expect(localStorage.getItem("sf_profile_email")).toBe("attacker@evil.example");
  });

  test("sameSite strict blocks the attack simulation", () => {
    render(<CsrfBasic />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "Strict" } });
    fireEvent.click(screen.getByRole("button", { name: /simulate attack/i }));
    expect(screen.getByText(/attack blocked/i)).toBeTruthy();
    expect(localStorage.getItem("sf_profile_email")).not.toBe("attacker@evil.example");
  });
});