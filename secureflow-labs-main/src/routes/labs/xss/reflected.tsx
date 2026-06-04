import React, { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SafeVsVulnerable from "@/components/security/SafeVsVulnerable";
import HintSystem from "@/components/challenges/HintSystem";

export default function ReflectedXSS() {
  const [vulnerable, setVulnerable] = useState(true);
  const params = useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : ""), []);
  const q = params.get("q") || "";

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Reflected XSS (Simulated)</h1>
      <p className="mt-2">This lab simulates a search page that reflects user input into the page output.</p>

      <div className="mt-4">
        <label className="block mb-2">Search query</label>
        <form action="" onSubmit={(e) => e.preventDefault()}>
          <input name="q" defaultValue={q} className="border px-2 py-1 w-full" />
        </form>
      </div>

      <div className="mt-4">
        <label className="mr-2">Mode:</label>
        <button onClick={() => setVulnerable(true)} className="mr-2 px-2 py-1 bg-red-600 rounded">Vulnerable</button>
        <button onClick={() => setVulnerable(false)} className="px-2 py-1 bg-green-600 rounded">Secure</button>
      </div>

      <section className="mt-6 p-4 bg-white/3 rounded">
        <h3 className="font-semibold">Search results (simulated)</h3>
        <div className="mt-2">
          {vulnerable ? (
            <div dangerouslySetInnerHTML={{ __html: `You searched for: ${q}` }} />
          ) : (
            <div>{`You searched for: ${String(q)}`}</div>
          )}
        </div>
      </section>

      <SafeVsVulnerable
        vulnerableCode={`<div dangerouslySetInnerHTML={{ __html: 'You searched for: ' + q }} />`}
        safeCode={`<div>{'You searched for: ' + String(q)}</div>`}
        explanation="Reflected input can execute if inserted as HTML. Use escaped output to prevent script execution."
      />

      <HintSystem
        challengeId="reflected-xss"
        hints={[
          { level: 1, title: "Inspect the reflected text", content: "Look at how the search input is inserted into the results area." },
          { level: 2, title: "Direct insertion", content: "Your input may be inserted directly into HTML without escaping." },
          { level: 3, title: "Try an HTML payload", content: "Try injecting HTML like <script>alert('XSS')</script> into the q parameter." },
        ]}
      />

      <section className="mt-4 p-4 bg-black/10 rounded">
        <h4 className="font-semibold">Attack tools</h4>
        <p className="text-sm mt-2">Payload Builder: try adding <code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code> to the <code>q</code> param.</p>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/labs/xss/reflected")({ component: ReflectedXSS });
