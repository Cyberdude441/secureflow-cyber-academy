"use client";

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/reports/new")({ component: NewReport });

function NewReport() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In a real app we'd POST to an API; here we just show success
    setSubmitted(true);
    console.log("Created report:", { title, desc });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "New report" }]} />
      <PageHeader
        title="New report"
        description="Create a new analytics report for your workspace."
      />

      {!submitted ? (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Report title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <Textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Short description"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button type="submit">Create report</Button>
            <Button variant="outline" asChild>
              <Link to="/dashboard">Cancel</Link>
            </Button>
          </div>
        </form>
      ) : (
        <div className="mt-6 rounded-lg border border-border/60 bg-card/60 p-6">
          <h3 className="text-lg font-semibold">Report created</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Your report was created successfully.
          </p>
          <div className="mt-4">
            <Button asChild>
              <Link to="/dashboard">Back to dashboard</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
