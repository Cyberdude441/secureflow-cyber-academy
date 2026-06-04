import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Loader2 } from "lucide-react";

export const Route = createFileRoute("/_app/user-search")({ component: UserSearch });

const seed = [
  {
    id: 1,
    name: "Priya Shah",
    username: "priya",
    email: "priya@secureflow.io",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Marcus Lee",
    username: "marcus",
    email: "marcus@secureflow.io",
    role: "Member",
    status: "Active",
  },
  {
    id: 3,
    name: "Sara Okafor",
    username: "sara",
    email: "sara@northwind.com",
    role: "Member",
    status: "Invited",
  },
  {
    id: 4,
    name: "Devon Kim",
    username: "devon",
    email: "devon@helio.dev",
    role: "Viewer",
    status: "Active",
  },
  {
    id: 5,
    name: "Maya Rivera",
    username: "maya",
    email: "maya@atlas.bank",
    role: "Member",
    status: "Suspended",
  },
];

function UserSearch() {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const filtered = seed.filter(
    (u) =>
      !q ||
      u.name.toLowerCase().includes(q.toLowerCase()) ||
      u.email.includes(q.toLowerCase()) ||
      u.username.includes(q.toLowerCase()),
  );
  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "User Search" }]} />
      <PageHeader
        title="User Search"
        description="Find users across your organization. (Scenario 2 — UNION-based injection target)"
      />

      <Card className="border-border/60 bg-card/60 shadow-card">
        <CardContent className="p-5">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setTimeout(() => setLoading(false), 400);
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name, username, or email..."
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Search
            </Button>
          </form>

          <div className="mt-5 rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="h-7 w-7">
                          <AvatarFallback className="text-[10px] bg-primary/20 text-primary">
                            {u.name
                              .split(" ")
                              .map((w) => w[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{u.name}</p>
                          <p className="text-xs text-muted-foreground">@{u.username}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                    <TableCell>
                      <Badge variant={u.role === "Admin" ? "default" : "secondary"}>{u.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs ${u.status === "Active" ? "text-success" : u.status === "Suspended" ? "text-destructive" : "text-muted-foreground"}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${u.status === "Active" ? "bg-success" : u.status === "Suspended" ? "bg-destructive" : "bg-muted-foreground"}`}
                        />
                        {u.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="py-10 text-center text-sm text-muted-foreground"
                    >
                      No users match your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
