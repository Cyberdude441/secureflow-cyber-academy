import React, { useState } from "react";
import { awardXP, deductXP, completeChallenge, unlockAchievement } from "@/lib/progression";

type Props = {
  id: string;
  title?: string;
  vulnerableCode: string;
  vulnerableLine: number; // 1-based
  explanation: string;
  rewardXP?: number;
};

export default function CodeReviewChallenge({ id, title = "Code Review", vulnerableCode, vulnerableLine, explanation, rewardXP = 100 }: Props) {
  const lines = vulnerableCode.split("\n");
  const [selected, setSelected] = useState<number | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function submit() {
    if (selected === vulnerableLine) {
      setUnlocked(true);
      setMessage("Correct — exploit unlocked");
      completeChallenge(id, undefined, rewardXP);
      awardXP(rewardXP);
      unlockAchievement("SQL Detective");
    } else {
      setMessage("Incorrect — that line is not the vulnerable one.");
      deductXP(5);
    }
  }

  return (
    <div className="p-4 bg-white/5 rounded">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-3 grid grid-cols-12 gap-2">
        <div className="col-span-12 lg:col-span-8">
          <pre className="text-sm bg-black/5 p-3 rounded overflow-auto">
            {lines.map((l, i) => (
              <div key={i} className={`flex items-start gap-3 ${selected === i + 1 ? "bg-yellow-700/10" : ""}`}>
                <button onClick={() => setSelected(i + 1)} className="w-10 text-right text-xs text-zinc-400 select-none">{i + 1}</button>
                <code className="whitespace-pre-wrap">{l}</code>
              </div>
            ))}
          </pre>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <div className="p-3 bg-black/5 rounded">
            <div className="text-sm font-medium mb-2">Task</div>
            <div className="text-xs">Click the vulnerable line to validate and unlock the exploit.</div>
            <div className="mt-3">
              <button onClick={submit} className="px-3 py-1 bg-blue-600 rounded text-white">Validate</button>
            </div>
            {message ? <div className="mt-3 text-sm">{message}</div> : null}
            {unlocked ? (
              <div className="mt-3 text-sm text-green-400">
                <div><strong>Why vulnerable:</strong></div>
                <div className="mt-1 text-xs">{explanation}</div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
