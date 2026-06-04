import React from "react";
import { createFileRoute } from "@tanstack/react-router";

function Assessment() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Final Assessment (Simulated)</h1>
      <p className="mt-2">This page will host a combined multi-challenge assessment with scoring and certificate generation.</p>
    </main>
  );
}

export const Route = createFileRoute("/assessment")({ component: Assessment });

export default Assessment;
