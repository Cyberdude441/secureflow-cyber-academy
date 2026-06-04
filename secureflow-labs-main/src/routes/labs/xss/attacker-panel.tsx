import React, { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getCaptures, clearCaptures, removeCapture, Capture } from "@/lib/attackerCapture";
import { toast } from "sonner";

export default function AttackerPanel() {
  const [captures, setCaptures] = useState<Capture[]>([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    setCaptures(getCaptures());
    function onStorage() {
      setCaptures(getCaptures());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const filtered = useMemo(() => {
    return captures.filter((c) => {
      if (q && !(c.payload + c.capturedValue + c.victim + c.sourceLab).toLowerCase().includes(q.toLowerCase())) return false;
      if (filter && c.sourceLab !== filter) return false;
      return true;
    });
  }, [captures, q, filter]);

  function handleClear() {
    clearCaptures();
    setCaptures([]);
    toast("All captures cleared");
  }

  function handleRemove(id: string) {
    removeCapture(id);
    setCaptures(getCaptures());
    toast("Capture removed");
  }

  const labs = Array.from(new Set(captures.map((c) => c.sourceLab)));

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Attacker Panel (Simulated)</h1>
      <p className="mt-2">Displays simulated captures produced by labs. No real cookies are used.</p>

      <div className="mt-4 flex gap-2">
        <input placeholder="Search captures" value={q} onChange={(e) => setQ(e.target.value)} className="border px-2 py-1" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border px-2 py-1">
          <option value="">All labs</option>
          {labs.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <button onClick={handleClear} className="ml-auto px-3 py-1 bg-red-600 rounded text-white">Clear All</button>
      </div>

      <section className="mt-4">
        {filtered.length === 0 ? (
          <div className="mt-6 p-6 bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-lg text-center text-sm animate-pulse">No captured data yet</div>
        ) : (
          <div className="mt-3 space-y-3">
            {filtered.map((ev) => (
              <div key={ev.id} className="p-3 bg-white/5 rounded flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm text-zinc-400">{new Date(ev.timestamp).toLocaleString()}</div>
                  <div><strong>Victim:</strong> {ev.victim}</div>
                  <div><strong>Source:</strong> {ev.sourceLab}</div>
                  <div><strong>Captured:</strong> <code>{ev.capturedValue}</code></div>
                  <div><strong>Payload:</strong> <code className="break-all">{ev.payload}</code></div>
                </div>
                <div className="mt-2 sm:mt-0">
                  <button onClick={() => handleRemove(ev.id)} className="px-2 py-1 bg-red-600 rounded text-white">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export const Route = createFileRoute("/labs/xss/attacker-panel")({ component: AttackerPanel });

