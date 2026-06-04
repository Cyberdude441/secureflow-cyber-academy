import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Users, ShieldCheck, Activity, AlertTriangle, Search, Lock } from "lucide-react";

export const Route = createFileRoute("/_app/admin")({ component: AdminPage });

const users = [
  {
    name: "Priya Shah",
    email: "priya@secureflow.io",
    role: "Admin",
    status: "Active",
    lastSeen: "Just now",
  },
  {
    name: "Marcus Lee",
    email: "marcus@secureflow.io",
    role: "Member",
    status: "Active",
    lastSeen: "5m ago",
  },
  {
    name: "Sara Okafor",
    email: "sara@northwind.com",
    role: "Member",
    status: "Invited",
    lastSeen: "—",
  },
  {
    name: "Devon Kim",
    email: "devon@helio.dev",
    role: "Viewer",
    status: "Active",
    lastSeen: "1h ago",
  },
  {
    name: "Maya Rivera",
    email: "maya@atlas.bank",
    role: "Member",
    status: "Suspended",
    lastSeen: "3d ago",
  },
  {
    name: "Jules Park",
    email: "jules@secureflow.io",
    role: "Admin",
    status: "Active",
    lastSeen: "Yesterday",
  },
];

function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(true);
  const [q, setQ] = useState("");

  if (!isAdmin) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center text-center">
        <div>
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-destructive/15 text-destructive">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-2xl font-semibold">403 — Access denied</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            You do not have permission to access this page. Contact a workspace admin if you believe
            this is a mistake.
          </p>
          <Button className="mt-6" onClick={() => setIsAdmin(true)}>
            Switch to admin (demo)
          </Button>
        </div>
      </div>
    );
  }

  const filtered = users.filter(
    (u) =>
      !q || u.name.toLowerCase().includes(q.toLowerCase()) || u.email.includes(q.toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "Admin" }]} />
      <PageHeader
        title="Admin Panel"
        description="Manage users, roles, and workspace-wide policies."
        action={
          <Button variant="outline" onClick={() => setIsAdmin(false)}>
            Simulate non-admin
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value="1,284" delta="+4.2%" icon={Users} />
        <StatCard label="Admins" value="12" delta="+1" icon={ShieldCheck} />
        <StatCard label="Active sessions" value="318" delta="+8.0%" icon={Activity} />
        <StatCard label="Flagged events" value="3" delta="-2" icon={AlertTriangle} trend="down" />
      </div>

      <Card className="mt-6 border-border/60 bg-card/60 shadow-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Users</CardTitle>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9 w-64"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Filter users..."
              />
            </div>
            <Button variant="outline">Export</Button>
            <Button>Invite</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last seen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.email}>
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
                        <span className="text-sm font-medium">{u.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          u.role === "Admin"
                            ? "default"
                            : u.role === "Viewer"
                              ? "outline"
                              : "secondary"
                        }
                      >
                        {u.role}
                      </Badge>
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
                    <TableCell className="text-sm text-muted-foreground">{u.lastSeen}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
