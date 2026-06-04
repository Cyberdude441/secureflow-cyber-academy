import { render, fireEvent, screen } from "@testing-library/react";
import { describe, beforeEach, test, expect } from "vitest";
import ReflectedXSS from "../src/routes/labs/xss/reflected";
import StoredXSS from "../src/routes/labs/xss/stored";
import DomXSS from "../src/routes/labs/xss/dom";

describe("XSS labs", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, "", "/labs/xss/reflected");
  });

  test("reflected XSS renders payload result", () => {
    window.history.pushState({}, "", "/labs/xss/reflected?q=%3Cimg%20onerror%3D1%3E");
    render(<ReflectedXSS />);
    expect(screen.getAllByText(/you searched for/i).length).toBeGreaterThan(0);
  });

  test("stored XSS persists a comment", () => {
    render(<StoredXSS />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "<script>alert(1)</script>" } });
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(localStorage.getItem("sf_stored_comments")).toContain("alert(1)");
  });

  test("dom XSS reads hash source", () => {
    window.history.pushState({}, "", "/labs/xss/dom#<svg onload=1>");
    render(<DomXSS />);
    expect(screen.getByText(/dom sink/i)).toBeTruthy();
  });
});