"use client";

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/new")({ component: NewPost });

function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    console.log("New post", { title, body });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "New post" }]} />
      <PageHeader title="New post" description="Create a new blog post for your workspace." />

      {!saved ? (
        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Content</label>
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write something..."
            />
          </div>
          <div className="flex items-center gap-2">
            <Button type="submit">Publish</Button>
            <Button variant="outline" asChild>
              <Link to="/dashboard">Cancel</Link>
            </Button>
          </div>
        </form>
      ) : (
        <div className="mt-6 rounded-lg border border-border/60 bg-card/60 p-6">
          <h3 className="text-lg font-semibold">Post published</h3>
          <p className="mt-2 text-sm text-muted-foreground">Your post is live.</p>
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
