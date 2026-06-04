import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Database, Search } from "lucide-react";
import { HintAccordion, CodeBlock } from "@/components/scenarios/HintAccordion";
import CodeReviewChallenge from "@/components/challenges/CodeReviewChallenge";

export const Route = createFileRoute("/_app/scenarios/union")({ component: UnionInjection });

const rows = [
  { id: 1, name: "Priya Shah", email: "priya@secureflow.io" },
  { id: 2, name: "Marcus Lee", email: "marcus@secureflow.io" },
  { id: 3, name: "Sara Okafor", email: "sara@northwind.com" },
];

function UnionInjection() {
  const [q, setQ] = useState("");
  const leaked = /union\s+select/i.test(q);
  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/dashboard" },
          { label: "Scenarios", to: "/scenarios" },
          { label: "UNION Injection" },
        ]}
      />
      <PageHeader
        title="Scenario 2 — UNION-based Injection"
        description="Exfiltrate sensitive data via a vulnerable search endpoint."
        action={
          <div className="flex gap-2">
            <Badge variant="secondary">Intermediate</Badge>
            <Badge variant="secondary">SQL Injection</Badge>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">User search</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-9"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search users by name..."
                />
              </div>
              <div className="mt-4 rounded-lg border border-border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows
                      .filter(
                        (r) => !q || r.name.toLowerCase().includes(q.toLowerCase().split("'")[0]),
                      )
                      .map((r) => (
                        <TableRow key={r.id}>
                          <TableCell>{r.id}</TableCell>
                          <TableCell>{r.name}</TableCell>
                          <TableCell className="text-muted-foreground">{r.email}</TableCell>
                        </TableRow>
                      ))}
                    {leaked && (
                      <>
                        <TableRow className="bg-success/5">
                          <TableCell className="text-success">99</TableCell>
                          <TableCell className="text-success">admin</TableCell>
                          <TableCell className="text-success">$2b$10$hash...exfiltrated</TableCell>
                        </TableRow>
                        <TableRow className="bg-success/5">
                          <TableCell className="text-success">100</TableCell>
                          <TableCell className="text-success">root</TableCell>
                          <TableCell className="text-success">$2b$10$other...exfiltrated</TableCell>
                        </TableRow>
                      </>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Query template</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <CodeBlock label="Server query">{`SELECT id, name, email FROM users
WHERE name LIKE '%\${input}%';`}</CodeBlock>
              <CodeBlock label="Example payload">{`' UNION SELECT id, username, password_hash FROM auth_users --`}</CodeBlock>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" /> Challenge brief
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                Use a UNION SELECT to combine the legitimate query with one that returns data from a
                sensitive table.
              </p>
              <p>Match the column count and types of the original query.</p>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card/60 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Hints</CardTitle>
            </CardHeader>
            <CardContent>
              <HintAccordion
                hints={[
                  "Determine how many columns the original SELECT returns.",
                  "Use ORDER BY n-- to enumerate column count, then craft a matching UNION.",
                  "Try: ' UNION SELECT 1, username, password_hash FROM auth_users --",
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
                id="union-review"
                title="Search query review"
                vulnerableCode={`SELECT id, name, email FROM users WHERE name LIKE '%${"input"}%';`}
                vulnerableLine={1}
                explanation={`The LIKE clause is built using string interpolation; an attacker can inject SQL to alter the query. Use parameterized queries.`}
                rewardXP={100}
              />
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
