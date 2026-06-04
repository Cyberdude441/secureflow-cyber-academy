import React from "react";
import { createFileRoute } from "@tanstack/react-router";

function LabsIndex() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Scenario Hub</h1>
      <p className="mb-6">Browse the available safe, simulated labs.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a href="/labs/xss/reflected" className="p-4 bg-white/5 rounded-lg hover:shadow">
          <h3 className="font-semibold">Reflected XSS</h3>
          <p className="text-sm">Trigger reflected script execution from a search param.</p>
          <div className="mt-2 text-xs">Difficulty: Easy • Est: 10m • XP: 50</div>
        </a>

        <a href="/labs/xss/stored" className="p-4 bg-white/5 rounded-lg hover:shadow">
          <h3 className="font-semibold">Stored XSS</h3>
          <p className="text-sm">Submit a comment that persists and renders unsafely.</p>
          <div className="mt-2 text-xs">Difficulty: Medium • Est: 20m • XP: 100</div>
        </a>

        <a href="/labs/xss/dom" className="p-4 bg-white/5 rounded-lg hover:shadow">
          <h3 className="font-semibold">DOM XSS</h3>
          <p className="text-sm">Craft a payload using the URL fragment to reach innerHTML sinks.</p>
          <div className="mt-2 text-xs">Difficulty: Medium • Est: 15m • XP: 80</div>
        </a>

        <a href="/labs/xss/attacker-panel" className="p-4 bg-white/5 rounded-lg hover:shadow">
          <h3 className="font-semibold">Attacker Panel (Cookie Theft)</h3>
          <p className="text-sm">View captured fake cookies from simulated payloads.</p>
        </a>

        <a href="/labs/xss/csp-demo" className="p-4 bg-white/5 rounded-lg hover:shadow">
          <h3 className="font-semibold">CSP Demo</h3>
          <p className="text-sm">See how unsafe-inline defeats a CSP header in practice.</p>
        </a>

        <a href="/labs/csrf/basic" className="p-4 bg-white/5 rounded-lg hover:shadow">
          <h3 className="font-semibold">CSRF: Profile Update</h3>
          <p className="text-sm">Simulate a CSRF attack that updates a user's email.</p>
        </a>
      </div>
    </main>
  );
}

export const Route = createFileRoute("/labs/")({ component: LabsIndex });

export default LabsIndex;
