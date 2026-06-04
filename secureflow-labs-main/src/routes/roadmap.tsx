import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getProgress } from "@/lib/progression";

function Roadmap() {
  const p = getProgress();
  const completed = new Set(p.completedChallenges);
  const nodes = [
    { id: "intro", label: "Intro" },
    { id: "reflected", label: "Reflected XSS" },
    { id: "stored", label: "Stored XSS" },
    { id: "dom", label: "DOM XSS" },
    { id: "sqli_basics", label: "SQLi Basics" },
    { id: "sqli_adv", label: "SQLi Advanced" },
    { id: "csrf", label: "CSRF" },
    { id: "final", label: "Final Assessment" },
  ];

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Learning Roadmap</h1>
      <div className="mt-4 space-y-2">
        {nodes.map((n) => (
          <div key={n.id} className="p-3 bg-white/5 rounded flex items-center justify-between">
            <div>{n.label}</div>
            <div className="text-sm">{completed.has(n.id) ? "Completed" : "Locked"}</div>
          </div>
        ))}
      </div>
    </main>
  );
}

export const Route = createFileRoute("/roadmap")({ component: Roadmap });

export default Roadmap;
