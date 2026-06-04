import React, { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SafeVsVulnerable from "@/components/security/SafeVsVulnerable";
import HintSystem from "@/components/challenges/HintSystem";
import { addCapture } from "@/lib/attackerCapture";
import { toast } from "sonner";

export default function DomXSS() {
  const [payload, setPayload] = useState("");
  const sinkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // read fragment
    const frag = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    if (frag) setPayload(frag);
  }, []);

  function runUnsafe() {
    if (sinkRef.current) sinkRef.current.innerHTML = payload;
    try {
      const lower = String(payload).toLowerCase();
      if (lower.includes("<script") || lower.includes("onerror=")) {
        addCapture({ victim: "demo-victim", sourceLab: "DOM XSS", payload, capturedValue: "session=demo-user-123" });
        toast("Capture Sent To Attacker Panel");
      }
    } catch (e) {
      // ignore
    }
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">DOM XSS (Simulated)</h1>
      <p className="mt-2">This frontend-only lab reads <code>window.location.hash</code> and writes to <code>innerHTML</code>.</p>

      <div className="mt-4">
        <label className="block mb-2">Payload (will be taken from URL fragment on load)</label>
        <input value={payload} onChange={(e) => setPayload(e.target.value)} className="border p-2 w-full" />
        <div className="mt-2">
          <button onClick={runUnsafe} className="px-3 py-1 bg-red-600 rounded text-white">Run (unsafe)</button>
        </div>
      </div>

      <section className="mt-6 p-4 bg-white/3 rounded">
        <h4 className="font-semibold">DOM Sink</h4>
        <div ref={sinkRef} className="mt-2 p-2 bg-black/5 rounded min-h-[80px]" />
      </section>

      <SafeVsVulnerable
        vulnerableCode={`element.innerHTML = value`}
        safeCode={`element.textContent = value`}
        explanation="Writing to innerHTML can execute scripts; using textContent prevents HTML parsing and execution."
      />

      <HintSystem
        challengeId="dom-xss"
        hints={[
          { level: 1, title: "Fragment source", content: "Observe the URL fragment is used as input." },
          { level: 2, title: "Hash rendering", content: "The app reads window.location.hash and places it into the DOM." },
          { level: 3, title: "Sinks", content: "Look for unsafe sinks like innerHTML and eval." },
        ]}
      />

      <section className="mt-6">
        <h4 className="font-semibold">Visual Flow</h4>
        <p className="text-sm mt-2">Source → Browser → DOM → Execution</p>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/labs/xss/dom")({ component: DomXSS });

