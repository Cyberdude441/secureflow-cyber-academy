import React, { useEffect, useState } from "react";

type Hint = { level: number; title: string; content: string };

type Props = {
  challengeId: string;
  hints: Hint[];
  xpPenalty?: { [level: number]: number };
};

export default function HintSystem({ challengeId, hints, xpPenalty = { 1: 5, 2: 10, 3: 20 } }: Props) {
  const STORAGE = `sf_hints_${challengeId}`;
  const [revealed, setRevealed] = useState<number[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setRevealed(JSON.parse(raw));
    } catch (e) {
      setRevealed([]);
    }
  }, [STORAGE]);

  function reveal(level: number) {
    if (revealed.includes(level)) return;
    const next = [...revealed, level].sort((a, b) => a - b);
    setRevealed(next);
    localStorage.setItem(STORAGE, JSON.stringify(next));
  }

  const totalPenalty = revealed.reduce((s, l) => s + (xpPenalty[l] || 0), 0);

  return (
    <div className="mt-4 p-4 bg-white/5 rounded">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">Hints</h4>
        <div className="text-sm text-zinc-400">XP Penalty: -{totalPenalty}</div>
      </div>

      <div className="mt-3 space-y-2">
        {hints.map((h) => (
          <div key={h.level} className="p-3 bg-black/5 rounded">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Hint {h.level}: {h.title}</div>
              </div>
              <div>
                <button onClick={() => reveal(h.level)} className="px-2 py-1 bg-zinc-700 rounded text-sm">Reveal</button>
              </div>
            </div>
            {revealed.includes(h.level) ? <div className="mt-2 text-sm text-zinc-300">{h.content}</div> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
