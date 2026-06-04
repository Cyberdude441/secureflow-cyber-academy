import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ShieldAlert, CheckCircle2, AlertCircle } from "lucide-react";
import { HintAccordion, CodeBlock } from "@/components/scenarios/HintAccordion";
import CodeReviewChallenge from "@/components/challenges/CodeReviewChallenge";

export const Route = createFileRoute("/_app/scenarios/login-bypass")({ component: LoginBypass });

function LoginBypass() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [result, setResult] = useState<"ok" | "fail" | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated vulnerable behavior: classic SQLi bypass
    if (
      /'\s*or\s*'?1'?='?1/i.test(u) ||
      /'\s*or\s*'?1'?='?1/i.test(p) ||
      u.includes("' --") ||
      u.includes("'--")
    ) {
      setResult("ok");
    } else {
      setResult("fail");
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/dashboard" },
          { label: "Scenarios", to: "/scenarios" },
          { label: "Login Bypass" },
        ]}
      />
      <PageHeader
        title="Scenario 1 — SQLi Login Bypass"
        description="Bypass authentication by manipulating the login query."
        action={
          <div className="flex gap-2">
            <Badge variant="default">Beginner</Badge>
            <Badge variant="secondary">SQL Injection</Badge>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Vulnerable login form</CardTitle>
            </CardHeader>
            <CardContent>
              {result === "ok" && (
                <Alert className="mb-4 border-success/40 bg-success/10">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <AlertDescription className="text-success">
                    Login bypassed. You are signed in as admin.
                  </AlertDescription>
                </Alert>
              )}
              {result === "fail" && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Invalid credentials. Try a payload that breaks the WHERE clause.
                  </AlertDescription>
                </Alert>
              )}
              <form onSubmit={submit} className="space-y-3 max-w-sm">
                <div className="space-y-1.5">
                  <Label>Username</Label>
                  <Input value={u} onChange={(e) => setU(e.target.value)} placeholder="admin" />
                </div>
                <div className="space-y-1.5">
                  <Label>Password</Label>
                  <Input value={p} onChange={(e) => setP(e.target.value)} placeholder="••••••••" />
                </div>
                <Button type="submit">Sign in</Button>
              </form>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Example payloads</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <CodeBlock label="Username field">{`admin' --`}</CodeBlock>
              <CodeBlock label="Username field">{`' OR '1'='1' --`}</CodeBlock>
              <CodeBlock label="Query (server-side, vulnerable)">{`SELECT * FROM users
WHERE username = '\${input}' AND password = '\${pwd}';`}</CodeBlock>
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
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                This endpoint concatenates user input directly into a SQL query without
                parameterization.
              </p>
              <p>
                Your goal: log in as <span className="text-foreground font-medium">admin</span>{" "}
                without knowing the password.
              </p>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Hints</CardTitle>
            </CardHeader>
            <CardContent>
              <HintAccordion
                hints={[
                  "The query uses single quotes around the input. What happens if you include one in your payload?",
                  "SQL comments (-- ) can terminate the rest of the WHERE clause early.",
                  "Try injecting a tautology like ' OR '1'='1' -- into the username field.",
                ]}
              />
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Code review</CardTitle>
            </CardHeader>
            <CardContent>
              <CodeReviewChallenge
                id="login-bypass-review"
                title="Login query review"
                vulnerableCode={`const query = "SELECT * FROM users WHERE username = '" + input + "' AND password = '" + pwd + "'";`}
                vulnerableLine={1}
                explanation={`User input is concatenated directly into SQL without parameterization. Use prepared statements instead.`}
                rewardXP={50}
              />
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
