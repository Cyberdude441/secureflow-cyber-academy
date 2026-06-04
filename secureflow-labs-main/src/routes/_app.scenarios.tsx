import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock, ArrowRight, ShieldAlert, Database, Clock } from "lucide-react";

export const Route = createFileRoute("/_app/scenarios")({ component: ScenariosLayout });

const scenarios = [
  {
    to: "/scenarios/login-bypass",
    title: "SQLi Login Bypass",
    category: "SQL Injection",
    difficulty: "Beginner",
    icon: ShieldAlert,
    desc: "Bypass authentication on a vulnerable login form using classic SQLi payloads.",
  },
  {
    to: "/scenarios/union",
    title: "UNION-based Injection",
    category: "SQL Injection",
    difficulty: "Intermediate",
    icon: Database,
    desc: "Exfiltrate data from a search endpoint by appending a UNION SELECT query.",
  },
  {
    to: "/scenarios/blind",
    title: "Blind Time-based Injection",
    category: "SQL Injection",
    difficulty: "Advanced",
    icon: Clock,
    desc: "Extract data one bit at a time using response timing as your only signal.",
  },
] as const;

const locked = [
  { title: "SSRF", category: "Server-side" },
  { title: "JWT", category: "Auth" },
];

function ScenariosLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  // If on a child route, just render outlet
  if (path !== "/scenarios") return <Outlet />;

  return (
    <div className="mx-auto max-w-7xl page-scenarios">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "Scenario Hub" }]} />
      <PageHeader
        title="Scenario Hub"
        description="Hands-on cybersecurity challenges. Pick a scenario, launch the lab, and learn by doing."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((s) => (
          <Card
            key={s.to}
            className="group flex flex-col border-border/70 bg-card/80 shadow-card transition hover:-translate-y-1 hover:border-primary/50"
          >
            <CardContent className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center radius-angled bg-[color-mix(in_oklab,var(--primary)_12%,transparent)] text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="flex gap-1.5">
                  <Badge variant="secondary">{s.category}</Badge>
                  <Badge
                    variant={
                      s.difficulty === "Beginner"
                        ? "default"
                        : s.difficulty === "Advanced"
                          ? "destructive"
                          : "secondary"
                    }
                  >
                    {s.difficulty}
                  </Badge>
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{s.desc}</p>
              <Button asChild className="mt-5 w-full">
                <Link to={s.to}>
                  Launch challenge <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}

        <Card className="group flex flex-col border-border/70 bg-card/80 shadow-card transition hover:-translate-y-1 hover:border-primary/50">
          <CardContent className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between">
              <div className="grid h-10 w-10 place-items-center radius-soft bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-accent-foreground">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div className="flex gap-1.5">
                <Badge variant="secondary">Client-side</Badge>
                <Badge variant="default">Beginner</Badge>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">XSS</h3>
            <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
              Inject unsafe HTML into a reflected comment preview and trigger script execution in
              the browser.
            </p>
            <Button asChild className="mt-5 w-full">
              <Link to="/scenarios/xss">
                Launch challenge <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {locked.map((l) => (
          <Card
            key={l.title}
            className="border-dashed border-border/70 bg-card/40 shadow-none opacity-70"
          >
            <CardContent className="flex flex-col items-start p-6">
              <div className="grid h-10 w-10 place-items-center radius-angled bg-muted text-muted-foreground">
                <Lock className="h-4 w-4" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <h3 className="text-lg font-semibold">{l.title}</h3>
                <Badge variant="outline">Coming soon</Badge>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {l.category} category — challenges in development.
              </p>
              <Button className="mt-5 w-full" variant="outline" disabled>
                Locked
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
