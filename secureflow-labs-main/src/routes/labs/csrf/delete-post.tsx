import React, { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

// This page simulates an attacker-controlled page that auto-submits a GET request
// that causes state change in the victim app. The app is fully simulated using localStorage.

export default function CsrfDeletePost() {
  useEffect(() => {
    // simulate attack: set the profile email in localStorage to attacker@example.com
    localStorage.setItem("sf_profile_email", "attacker@evil.example");
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Attacker Page: GET-CSRF Simulation</h1>
      <p className="mt-2">This attacker page auto-submits a GET that in the simulation modifies victim state (profile email).</p>
      <p className="mt-4">If you now switch back to the victim tab (/labs/csrf/basic), you'll see the email changed.</p>
    </main>
  );
}

export const Route = createFileRoute("/labs/csrf/delete-post")({ component: CsrfDeletePost });

