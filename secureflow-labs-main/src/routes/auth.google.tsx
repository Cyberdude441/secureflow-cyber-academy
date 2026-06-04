"use client";

import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/google")({ component: GoogleAuth });

function GoogleAuth() {
  const nav = useNavigate();
  useEffect(() => {
    // Simulate OAuth redirect and sign-in
    const t = setTimeout(() => nav({ to: "/dashboard" }), 800);
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="rounded-lg border border-border/60 bg-card/60 p-8 text-center">
        <h2 className="text-lg font-semibold">Signing in with Google…</h2>
        <p className="mt-2 text-sm text-muted-foreground">Redirecting to your workspace.</p>
      </div>
    </div>
  );
}
