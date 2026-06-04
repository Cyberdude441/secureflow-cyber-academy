import React, { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export default function CspDemo() {
  const [executed, setExecuted] = useState(false);

  useEffect(() => {
    // simulate an inline script executing despite CSP (educational)
    try {
      // eslint-disable-next-line no-eval
      eval("window.__csp_demo_executed = true; void 0;");
      setExecuted(Boolean((window as any).__csp_demo_executed));
    } catch (e) {
      setExecuted(false);
    }
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">CSP Demonstration (Simulated)</h1>
      <p className="mt-2">This page shows a page with a simulated CSP header. The inline script demonstrates why <code>unsafe-inline</code> defeats CSP.</p>

      <section className="mt-4 p-4 bg-white/5 rounded">
        <h4 className="font-semibold">Simulated Response Header</h4>
        <pre className="mt-2">Content-Security-Policy: default-src 'self'; script-src 'unsafe-inline';</pre>
      </section>

      <section className="mt-4 p-4 bg-black/5 rounded">
        <h4 className="font-semibold">Result</h4>
        <div className="mt-2">Inline script executed: {executed ? "Yes" : "No"}</div>
      </section>

      <section className="mt-4 p-4 bg-white/3 rounded">
        <h4 className="font-semibold">Why CSP failed</h4>
        <p className="mt-2 text-sm">Because the policy allowed <code>unsafe-inline</code>, inline scripts still run; use nonces or hashes and avoid inline code.</p>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/labs/xss/csp-demo")({ component: CspDemo });

