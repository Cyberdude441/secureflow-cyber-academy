import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Loader2 } from "lucide-react";
import { HintAccordion, CodeBlock } from "@/components/scenarios/HintAccordion";

export const Route = createFileRoute("/_app/scenarios/blind")({ component: Blind });

function Blind() {
  const [q, setQ] = useState("");
  const [t, setT] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const run = () => {
    setLoading(true);
    const sleepMatch = /sleep\((\d+)\)/i.exec(q);
    const delay = sleepMatch ? Math.min(5, parseInt(sleepMatch[1], 10)) * 1000 : 250;
    const start = performance.now();
    setTimeout(() => {
      setT(Math.round(performance.now() - start));
      setLoading(false);
    }, delay);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/dashboard" },
          { label: "Scenarios", to: "/scenarios" },
          { label: "Blind SQLi" },
        ]}
      />
      <PageHeader
        title="Scenario 3 — Blind Time-based Injection"
        description="Extract data using only response timing as feedback."
        action={
          <div className="flex gap-2">
            <Badge variant="destructive">Advanced</Badge>
            <Badge variant="secondary">SQL Injection</Badge>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Username availability</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  run();
                }}
                className="flex gap-2"
              >
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Enter username to check..."
                />
                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Check
                </Button>
              </form>
              <div className="mt-5 rounded-lg border border-border bg-background/40 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response timing</span>
                  <span className="font-mono text-sm">{t === null ? "—" : `${t} ms`}</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-gradient-primary transition-all duration-500"
                    style={{ width: t === null ? "0%" : `${Math.min(100, t / 50)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  A clear deviation from baseline ({"<"}500ms) suggests a successful condition.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Sample payloads</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <CodeBlock label="Conditional sleep">{`admin' AND SLEEP(2)--`}</CodeBlock>
              <CodeBlock label="Boolean extraction">{`admin' AND IF(SUBSTRING(version(),1,1)='5', SLEEP(3), 0)--`}</CodeBlock>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> Challenge brief
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              When the response body never changes, side-channels like timing become your only data
              source. Construct a payload whose execution time depends on a database condition.
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Hints</CardTitle>
            </CardHeader>
            <CardContent>
              <HintAccordion
                hints={[
                  "Use SLEEP() inside a conditional to delay only when your guess is correct.",
                  "Bisect characters with SUBSTRING() and ASCII() to extract one byte at a time.",
                  "Automate with a script: binary-search ASCII range, threshold on response time.",
                ]}
              />
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
