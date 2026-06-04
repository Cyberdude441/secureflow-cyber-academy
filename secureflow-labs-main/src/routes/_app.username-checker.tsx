import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check, X, Loader2, Clock, Lightbulb } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/_app/username-checker")({ component: UsernameChecker });

function UsernameChecker() {
  const [name, setName] = useState("");
  const [state, setState] = useState<"idle" | "checking" | "taken" | "available">("idle");
  const [responseTime, setResponseTime] = useState(0);

  const check = () => {
    setState("checking");
    const start = performance.now();
    const taken = ["admin", "root", "support", "alex"].includes(name.toLowerCase());
    const delay = name.toLowerCase().startsWith("a") ? 1200 : 350;
    setTimeout(() => {
      setResponseTime(Math.round(performance.now() - start));
      setState(taken ? "taken" : "available");
    }, delay);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "Username Checker" }]} />
      <PageHeader
        title="Username Checker"
        description="Check if a username is available. (Scenario 3 — Blind time-based injection target)"
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="border-border/60 bg-card/60 shadow-card">
          <CardContent className="p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                check();
              }}
              className="flex gap-2"
            >
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter a username..."
              />
              <Button type="submit" disabled={!name || state === "checking"}>
                {state === "checking" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Check
              </Button>
            </form>

            <div className="mt-6 space-y-3">
              {state === "idle" && (
                <p className="text-sm text-muted-foreground">Try a username to see availability.</p>
              )}
              {state === "checking" && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> Querying database...
                </div>
              )}
              {state === "available" && (
                <div className="rounded-lg border border-success/30 bg-success/10 p-4">
                  <div className="flex items-center gap-2 text-success">
                    <Check className="h-4 w-4" />
                    <span className="text-sm font-medium">"{name}" is available</span>
                  </div>
                </div>
              )}
              {state === "taken" && (
                <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4">
                  <div className="flex items-center gap-2 text-destructive">
                    <X className="h-4 w-4" />
                    <span className="text-sm font-medium">"{name}" is already taken</span>
                  </div>
                </div>
              )}
              {state !== "idle" && state !== "checking" && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" /> Response time:{" "}
                  <span className="text-foreground font-mono">{responseTime}ms</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/60 shadow-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" /> Educational sidebar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Observe the response timing carefully. A binary signal (taken/available) plus
              measurable latency forms the basis of a blind, time-based attack.
            </p>
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="h1">
                <AccordionTrigger>Reveal hint 1</AccordionTrigger>
                <AccordionContent>
                  Compare response times between known-true and known-false queries.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="h2">
                <AccordionTrigger>Reveal hint 2</AccordionTrigger>
                <AccordionContent>
                  SLEEP() and pg_sleep() can amplify the signal when no response body changes.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="h3">
                <AccordionTrigger>Reveal hint 3</AccordionTrigger>
                <AccordionContent>
                  Bisect the alphabet character-by-character using a conditional that triggers SLEEP
                  only when the substring matches.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
