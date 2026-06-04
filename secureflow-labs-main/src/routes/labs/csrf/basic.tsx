import React, { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

const KEY = "sf_profile_email";

export default function CsrfBasic() {
  const [email, setEmail] = useState("");
  const [input, setInput] = useState("");
  const [sameSite, setSameSite] = useState<"None" | "Lax" | "Strict">("Lax");
  const [attackStatus, setAttackStatus] = useState<"success" | "blocked" | null>(null);

  useEffect(() => {
    const e = localStorage.getItem(KEY) || "victim@example.com";
    setEmail(e);
  }, []);

  function update() {
    localStorage.setItem(KEY, input);
    setEmail(input);
    setInput("");
  }

  function simulateAttack() {
    if (sameSite === "Strict") {
      setAttackStatus("blocked");
      return;
    }

    localStorage.setItem(KEY, "attacker@evil.example");
    setEmail("attacker@evil.example");
    setAttackStatus("success");
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">CSRF: Profile Email Update (Simulated)</h1>
      <p className="mt-2">This simulation stores a profile email in localStorage and demonstrates how an attacker could auto-submit a request.</p>

      <div className="mt-4 p-3 bg-white/5 rounded">
        <div><strong>Current email:</strong> {email}</div>
      </div>

      <div className="mt-4">
        <label className="block mb-1">Change email</label>
        <input value={input} onChange={(e) => setInput(e.target.value)} className="border p-2" />
        <div className="mt-2">
          <button onClick={update} className="px-3 py-1 bg-blue-600 rounded text-white">Update</button>
        </div>
      </div>

      <section className="mt-6 p-3 bg-black/5 rounded">
        <h4 className="font-semibold">Attacker Simulation</h4>
        <p className="mt-2 text-sm">Open <a className="underline" href="/labs/csrf/delete-post">the attacker demo</a> in another tab to auto-submit a request that updates this profile (simulated).</p>
      </section>

      <section className="mt-6 p-3 bg-black/5 rounded">
        <h4 className="font-semibold">SameSite Cookie Demonstration</h4>
        <p className="mt-2 text-sm">This educational toggle models how browser cookie policy changes cross-site request behavior.</p>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <div>
            <label className="block mb-1">SameSite policy</label>
            <select
              className="border p-2 rounded bg-background"
              value={sameSite}
              onChange={(e) => setSameSite(e.target.value as "None" | "Lax" | "Strict")}
            >
              <option value="None">None</option>
              <option value="Lax">Lax</option>
              <option value="Strict">Strict</option>
            </select>
          </div>
          <button onClick={simulateAttack} className="px-3 py-1 bg-blue-600 rounded text-white">
            Simulate attack
          </button>
        </div>
        <div className="mt-3 text-sm">
          {attackStatus === "success" ? (
            <span className="text-green-400">Attack Success: a cross-site request would carry the cookie.</span>
          ) : attackStatus === "blocked" ? (
            <span className="text-red-400">Attack Blocked: Strict cookies are not sent in this cross-site flow.</span>
          ) : (
            <span className="text-muted-foreground">Choose a policy and run the simulation.</span>
          )}
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {sameSite === "Strict"
            ? "Strict prevents the session cookie from being attached to the forged request."
            : "None and Lax allow the cookie to be sent in this simplified top-level navigation demo."}
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/labs/csrf/basic")({ component: CsrfBasic });

