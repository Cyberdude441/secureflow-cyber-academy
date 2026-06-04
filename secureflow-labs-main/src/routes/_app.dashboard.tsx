import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  FileText,
  MessageSquare,
  DollarSign,
  Plus,
  FileUp,
  UserPlus,
  Beaker,
} from "lucide-react";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Link } from "@tanstack/react-router";
import { StatCard } from "@/components/dashboard/StatCard";
import { AnalyticsChart } from "@/components/dashboard/AnalyticsChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DashboardOverview, loadDashboardOverview } from "@/lib/dashboard-overview";
import { isSupabaseConfigured } from "@/lib/supabase";
import { getCaptures } from "@/lib/attackerCapture";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

const iconMap = {
  users: Users,
  "file-text": FileText,
  "message-square": MessageSquare,
  "dollar-sign": DollarSign,
} as const;

function Dashboard() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteSent, setInviteSent] = useState(false);
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<any>(null);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      if (!isSupabaseConfigured) {
        if (isMounted) {
          setError("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to load live dashboard data.");
          setLoading(false);
        }
        return;
      }

      try {
        const nextOverview = await loadDashboardOverview();
        if (!isMounted) return;
        setOverview(nextOverview);
      } catch (requestError) {
        // Log the full error to help diagnose CORS/permissions/runtime failures
        // (visible in the browser console or server logs depending on where it occurs)
        // eslint-disable-next-line no-console
        console.error("loadDashboardOverview error", requestError);
        if (isMounted) setErrorDetails(requestError);
        if (!isMounted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load the Supabase dashboard overview.",
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      isMounted = false;
    };
  }, []);

  const metrics = overview?.metrics ?? [];
  const activity = overview?.activity ?? [];
  const notifications = overview?.notifications ?? [];
  const trafficTitle = overview?.traffic.title ?? "Traffic overview";
  const trafficSubtitle = overview?.traffic.subtitle ?? "Live Supabase data";
  const trafficSeries = overview?.traffic.series;

  const metricCards = useMemo(() => {
    return metrics.map((metric) => {
      const MetricIcon = metric.icon ? iconMap[metric.icon] : Users;
      return { ...metric, MetricIcon };
    });
  }, [metrics]);

  const [captures, setCaptures] = useState<any[]>([]);
  useEffect(() => {
    try {
      setCaptures(getCaptures());
      function onStorage() {
        setCaptures(getCaptures());
      }
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    } catch (e) {
      // ignore
    }
  }, []);

  function sendInvite(e?: React.FormEvent) {
    e?.preventDefault();
    if (!inviteEmail) return;
    setInviteSent(true);
    setTimeout(() => {
      setInviteOpen(false);
      setInviteEmail("");
      setInviteSent(false);
    }, 800);
  }

  function exportCSV() {
    const rows = [
      ["Metric", "Value", "Delta"],
      ["Active Users", "24,318", "+12.4%"],
      ["Blog Posts", "1,204", "+3.1%"],
      ["Comments", "8,912", "+18.0%"],
      ["Revenue", "$184.2K", "-2.1%"],
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "secureflow-report.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-7xl page-dashboard">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "Dashboard" }]} />
      <PageHeader
        title="Overview"
        description="A working surface for reporting, activity, and the living shape of your workspace."
        action={
          <Button asChild>
            <Link to="/reports/new">
              <Plus className="mr-1.5 h-4 w-4" /> New report
            </Link>
          </Button>
        }
      />
      {loading ? (
        <Card className="radius-soft border-border/70 bg-card/80 shadow-card">
          <CardContent className="p-6 text-sm text-muted-foreground">
            Loading live Supabase data...
          </CardContent>
        </Card>
      ) : error ? (
        <Card className="radius-soft border-border/70 bg-card/80 shadow-card">
          <CardContent className="p-6 text-sm text-muted-foreground">
            {error}
            {errorDetails ? (
              <details className="mt-3 text-xs text-muted-foreground">
                <summary className="cursor-pointer">Show diagnostic</summary>
                <pre className="whitespace-pre-wrap mt-2 text-xs">{(() => {
                  try {
                    if (errorDetails instanceof Error) return errorDetails.stack || errorDetails.message;
                    return typeof errorDetails === 'string' ? errorDetails : JSON.stringify(errorDetails, null, 2);
                  } catch (e) {
                    return String(errorDetails);
                  }
                })()}</pre>
              </details>
            ) : null}
          </CardContent>
        </Card>
      ) : metrics.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.25fr_0.85fr_0.85fr_1fr]">
          {metricCards.map((metric) => (
            <StatCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              delta={metric.delta}
              icon={metric.MetricIcon}
              trend={metric.trend}
            />
          ))}
        </div>
      ) : (
        <Card className="radius-soft border-border/70 bg-card/80 shadow-card">
          <CardContent className="p-6 text-sm text-muted-foreground">
            The Supabase dashboard source is connected, but it returned no metrics yet.
          </CardContent>
        </Card>
      )}
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="radius-soft panel-handmade bg-card/80 p-4 lg:p-5">
          <AnalyticsChart title={trafficTitle} subtitle={trafficSubtitle} series={trafficSeries} />
        </div>
        <div className="flex flex-col gap-4">
          <Card className="radius-angled border-border/70 bg-card/80 shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.length > 0 ? (
              notifications.map((n) => (
                <div
                  key={n.title}
                  className="radius-soft border border-border/60 bg-background/45 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium">{n.title}</p>
                    <span className="text-xs text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{n.desc}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No notifications loaded from Supabase yet.</p>
            )}
          </CardContent>
          </Card>

          <Card className="radius-angled border-border/70 bg-card/80 shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Recent Captures</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm">Total captures: {captures.length}</div>
              {captures.length > 0 ? (
                <div className="mt-2 text-xs">Latest: {captures[0].capturedValue}</div>
              ) : (
                <div className="mt-2 text-xs text-muted-foreground">No captures yet</div>
              )}
              <div className="mt-3">
                <Button asChild>
                  <Link to="/labs/xss/attacker-panel">Open Attacker Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="radius-soft border-border/70 bg-card/80 shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border/60">
            {activity.length > 0 ? (
              activity.map((a, i) => (
                <div key={i} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-[color-mix(in_oklab,var(--secondary)_20%,transparent)] text-secondary text-xs">
                      {a.who
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{a.who}</span> {" "}
                      <span className="text-muted-foreground">{a.what}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{a.when}</p>
                  </div>
                  <Badge
                    variant={a.tag === "security" ? "default" : "secondary"}
                    className="capitalize"
                  >
                    {a.tag}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="py-3 text-sm text-muted-foreground">No recent activity loaded yet.</p>
            )}
          </CardContent>
        </Card>
        <Card className="radius-angled border-border/70 bg-card/80 shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-auto flex-col gap-2 py-4">
                  <UserPlus className="h-4 w-4" />
                  <span className="text-xs">Invite</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite user</DialogTitle>
                  <DialogDescription>Send an invite to join your workspace.</DialogDescription>
                </DialogHeader>
                <form onSubmit={sendInvite} className="mt-4 space-y-4">
                  <Input
                    placeholder="user@example.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail((e.target as HTMLInputElement).value)}
                  />
                  <DialogFooter>
                    <Button type="submit">{inviteSent ? "Sending..." : "Send invite"}</Button>
                    <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
                      Cancel
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>

            <Button variant="outline" className="h-auto flex-col gap-2 py-4" asChild>
              <Link to="/posts/new">
                <FileUp className="h-4 w-4" />
                <span className="text-xs">New post</span>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto flex-col gap-2 py-4" asChild>
              <Link to="/scenarios">
                <Beaker className="h-4 w-4" />
                <span className="text-xs">Run lab</span>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto flex-col gap-2 py-4" onClick={exportCSV}>
              <FileText className="h-4 w-4" />
              <span className="text-xs">Export</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
