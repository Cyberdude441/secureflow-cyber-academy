import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getProgress } from "@/lib/progression";
import { getUnlocked } from "@/lib/achievements";

function Profile() {
  const p = getProgress();
  const a = getUnlocked();

  const completion = Math.round((p.completedChallenges.length / 20) * 100);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white/5 rounded">
          <div><strong>Level:</strong> {p.level}</div>
          <div><strong>XP:</strong> {p.totalXP}</div>
          <div><strong>Completion %:</strong> {completion}%</div>
        </div>
        <div className="p-4 bg-white/5 rounded">
          <div className="font-medium">Achievements</div>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {a.length === 0 ? <li>None yet</li> : a.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
    </main>
  );
}

export const Route = createFileRoute("/profile/me")({ component: Profile });

export default Profile;
