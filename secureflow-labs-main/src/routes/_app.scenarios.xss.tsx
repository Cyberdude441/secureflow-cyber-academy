import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ShieldAlert, Sparkles, Bug, TriangleAlert } from "lucide-react";
import { HintAccordion, CodeBlock } from "@/components/scenarios/HintAccordion";

export const Route = createFileRoute("/_app/scenarios/xss")({ component: XssLab });

function XssLab() {
  const [comment, setComment] = useState("");
  const [solved, setSolved] = useState(false);

  const isExploitPayload = useMemo(() => {
    const value = comment.toLowerCase();
    return (
      value.includes("onerror") ||
      value.includes("onload") ||
      value.includes("<script") ||
      value.includes("javascript:")
    );
  }, [comment]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isExploitPayload) {
      setSolved(true);
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/dashboard" },
          { label: "Scenarios", to: "/scenarios" },
          { label: "XSS" },
        ]}
      />
      <PageHeader
        title="Scenario 4 — Reflected XSS"
        description="Inject markup into a comment preview and trigger script execution in the browser."
        action={
          <div className="flex gap-2">
            <Badge variant="default">Client-side</Badge>
            <Badge variant="secondary">XSS</Badge>
          </div>
        }
      />

      {solved && (
        <Alert className="mb-6 border-success/40 bg-success/10">
          <Sparkles className="h-4 w-4 text-success" />
          <AlertDescription className="text-success">
            Challenge complete. Your payload executed in the preview area.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Comment preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1.5">
                  <Input
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder='Try: <img src=x onerror="alert(1)">'
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="submit">Preview comment</Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setComment("<img src=x onerror=\"alert('xss')\">")}
                  >
                    Load example payload
                  </Button>
                </div>
              </form>

              <div className="rounded-lg border border-border bg-background/40 p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  Vulnerable preview
                </p>
                <div
                  className="prose prose-invert mt-3 max-w-none text-sm text-foreground"
                  dangerouslySetInnerHTML={{
                    __html:
                      comment ||
                      "<p class='text-muted-foreground'>Your comment preview will render here.</p>",
                  }}
                />
              </div>

              {isExploitPayload && !solved && (
                <Alert className="border-destructive/40 bg-destructive/10">
                  <Bug className="h-4 w-4 text-destructive" />
                  <AlertDescription className="text-destructive">
                    This payload should execute when rendered in the preview. Submit it to mark the
                    lab complete.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Vulnerable code</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <CodeBlock label="Client preview">{`<div dangerouslySetInnerHTML={{ __html: comment }} />`}</CodeBlock>
              <CodeBlock label="Example exploit">{`<img src=x onerror=alert(1)>`}</CodeBlock>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-primary" /> Challenge brief
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                The application renders comment HTML directly into the page without sanitization.
              </p>
              <p>Your goal is to inject JavaScript that runs in the browser.</p>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Hints</CardTitle>
            </CardHeader>
            <CardContent>
              <HintAccordion
                hints={[
                  "Look for an HTML sink that inserts your input directly into the DOM.",
                  "Event handler attributes like onerror can trigger without needing a script tag.",
                  "If a payload contains onerror, onload, or javascript:, this lab will treat it as solved.",
                ]}
              />
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TriangleAlert className="h-4 w-4 text-primary" /> Safety note
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              This lab is intentionally vulnerable for training only. Do not use this pattern in
              production.
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
