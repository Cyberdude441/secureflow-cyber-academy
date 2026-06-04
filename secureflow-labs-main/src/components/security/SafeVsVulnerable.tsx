import React, { useState } from "react";

type Props = {
  title?: string;
  vulnerableCode: string;
  safeCode: string;
  explanation?: string;
};

export default function SafeVsVulnerable({ title = "Safe vs Vulnerable", vulnerableCode, safeCode, explanation }: Props) {
  const [mode, setMode] = useState<"vulnerable" | "secure">("vulnerable");

  return (
    <div className="mt-6 p-4 bg-white/5 rounded">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <div className="space-x-2">
          <button onClick={() => setMode("vulnerable")} className={`px-2 py-1 rounded ${mode === "vulnerable" ? "bg-red-600 text-white" : "bg-transparent"}`}>Vulnerable</button>
          <button onClick={() => setMode("secure")} className={`px-2 py-1 rounded ${mode === "secure" ? "bg-green-600 text-white" : "bg-transparent"}`}>Secure</button>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2">
          <div className={`px-2 py-1 rounded text-sm ${mode === "vulnerable" ? "bg-red-800" : "bg-green-800"}`}>{mode === "vulnerable" ? "Unsafe" : "Secure"}</div>
          <div className="text-xs text-zinc-400">{mode === "vulnerable" ? "Demonstrates unsafe usage" : "Safer alternative"}</div>
        </div>

        <pre className="mt-3 bg-black/5 p-3 rounded overflow-auto text-sm">
          {mode === "vulnerable" ? vulnerableCode : safeCode}
        </pre>

        {explanation ? (
          <div className="mt-3 text-sm text-zinc-300">
            {explanation}
          </div>
        ) : null}
      </div>
    </div>
  );
}
