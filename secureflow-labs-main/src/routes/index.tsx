import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MarketingNav, MarketingFooter } from "@/components/marketing/MarketingNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AnalyticsChart } from "@/components/dashboard/AnalyticsChart";
import { cn } from "@/lib/utils";
import { DashboardOverview, loadDashboardOverview } from "@/lib/dashboard-overview";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  Users,
  ShieldCheck,
  MessageSquare,
  LineChart,
  ArrowRight,
  Sparkles,
  Check,
  Activity,
  Lock,
  FileText,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const features = [
  {
    icon: Users,
    title: "User Management",
    desc: "Roles, sessions, and access controls with a beautiful admin UI.",
  },
  {
    icon: Lock,
    title: "Secure Authentication",
    desc: "Email, OAuth, and MFA primitives wired to a hardened auth flow.",
  },
  {
    icon: MessageSquare,
    title: "Blog Moderation",
    desc: "Built-in CMS with comment moderation and rate limiting.",
  },
  {
    icon: LineChart,
    title: "Real-Time Analytics",
    desc: "Live event pipelines and dashboards out of the box.",
  },
];

const testimonials = [
  {
    name: "Priya Shah",
    role: "Staff Engineer, Northwind",
    body: "We replaced three internal tools with SecureFlow. The dashboards are gorgeous and the labs taught my whole team to spot SQLi in code review.",
  },
  {
    name: "Marcus Lee",
    role: "CTO, Helio Labs",
    body: "It feels like Linear meets a security curriculum. Onboarding new engineers takes a day instead of a month.",
  },
  {
    name: "Sara Okafor",
    role: "Security Lead, Atlas Bank",
    body: "The scenario hub is the cleanest hands-on training environment I have seen. Production-grade and educational.",
  },
];

function Index() {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const trafficTitle = overview?.traffic.title ?? "Platform activity";
  const trafficSubtitle = overview?.traffic.subtitle ?? "Real-time event stream";
  const trafficSeries = overview?.traffic.series;

  return (
    <div className="min-h-screen bg-background page-home">
      <MarketingNav />

      <section className="relative overflow-hidden border-b border-border/60 bg-hero-glow">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--page-accent)] to-transparent opacity-70" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.06fr_0.94fr] lg:py-20">
          <div className="space-y-7">
            <Badge
              variant="secondary"
              className="inline-flex w-fit gap-1.5 border border-border bg-card/80 px-3 py-1"
            >
              <Sparkles className="h-3 w-3 text-primary" />
              <span className="text-xs">v2.0 · Scenario-led security workspace</span>
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-foreground md:text-6xl">
                SecureFlow Analytics
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                A hand-built security workspace shaped like a field notebook: analytics on one side,
                labs on the other, and each page carrying its own tone.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/register">
                  Get started <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/scenarios">Browse challenges</Link>
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Active Users", value: "24,318", icon: Users },
                { label: "Blog Posts", value: "1,204", icon: FileText },
                { label: "Labs Completed", value: "8,912", icon: MessageSquare },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={cn(
                    "radius-soft panel-handmade p-4",
                    index === 0 && "translate-y-2",
                    index === 2 && "-translate-y-1",
                  )}
                >
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="text-xs uppercase tracking-wide">{item.label}</span>
                    <item.icon className="h-3.5 w-3.5" />
                  </div>
                  <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                  <p className="text-xs text-success">+12.4%</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(181,106,60,.22),transparent_70%)] blur-2xl" />
            <div className="absolute right-8 top-0 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(53,94,59,.16),transparent_72%)] blur-2xl" />
            <div className="panel-handmade radius-angled relative overflow-hidden border border-border/70 bg-card/90 p-5">
              <div className="bg-paper-grid absolute inset-0 opacity-40" />
              <div className="relative rounded-[1.15rem_0.9rem_1.2rem_0.95rem] border border-border/70 bg-background/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                      Field report
                    </p>
                    <h2 className="mt-1 text-xl font-semibold">Platform activity</h2>
                  </div>
                  <div className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                    Updated live
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="radius-soft border border-border/70 bg-card/80 p-4">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span className="text-xs">Security posture</span>
                      <ShieldCheck className="h-4 w-4 text-secondary" />
                    </div>
                    <p className="mt-2 text-2xl font-semibold">94%</p>
                    <p className="text-xs text-secondary">Stable controls</p>
                  </div>
                  <div className="radius-angled border border-border/70 bg-card/80 p-4 translate-y-2">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span className="text-xs">Alert volume</span>
                      <Activity className="h-4 w-4 text-primary" />
                    </div>
                    <p className="mt-2 text-2xl font-semibold">18</p>
                    <p className="text-xs text-primary">Down 23%</p>
                  </div>
                </div>
                <div className="mt-4">
                  {loading ? (
                    <Card className="radius-soft border-border/70 bg-card/80 shadow-card">
                      <CardContent className="p-6 text-sm text-muted-foreground">
                        Loading live Supabase data...
                      </CardContent>
                    </Card>
                  ) : error ? (
                    <Card className="radius-soft border-border/70 bg-card/80 shadow-card">
                      <CardContent className="p-6 text-sm text-muted-foreground">{error}</CardContent>
                    </Card>
                  ) : (
                    <AnalyticsChart
                      title={trafficTitle}
                      subtitle={trafficSubtitle}
                      series={trafficSeries}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-border/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="space-y-4">
              <h2 className="section-rule inline-block text-3xl font-semibold tracking-tight">
                Everything needed to ship securely
              </h2>
              <p className="max-w-md text-muted-foreground">
                Production-grade primitives paired with an interactive lab so the product feels
                curated instead of assembled.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="radius-soft border-border/70 bg-card/80 shadow-card transition hover:-translate-y-1 hover:border-primary/50 md:translate-y-3">
                <CardContent className="p-6">
                  <div className="grid h-11 w-11 place-items-center radius-angled bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] text-primary">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium">User Management</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Roles, sessions, and access controls with a tactile admin surface.
                  </p>
                </CardContent>
              </Card>
              <Card className="radius-angled border-border/70 bg-card/80 shadow-card transition hover:-translate-y-1 hover:border-secondary/50 md:-translate-y-3">
                <CardContent className="p-6">
                  <div className="grid h-11 w-11 place-items-center radius-soft bg-[color-mix(in_oklab,var(--secondary)_16%,transparent)] text-secondary">
                    <Lock className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium">Secure Authentication</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Email, OAuth, and MFA primitives wired to a careful auth flow.
                  </p>
                </CardContent>
              </Card>
              <Card className="radius-angled border-border/70 bg-card/80 shadow-card transition hover:-translate-y-1 hover:border-accent/50">
                <CardContent className="p-6">
                  <div className="grid h-11 w-11 place-items-center radius-soft bg-[color-mix(in_oklab,var(--accent)_20%,transparent)] text-accent-foreground">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium">Blog Moderation</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    CMS tooling with moderation, comments, and rate limits.
                  </p>
                </CardContent>
              </Card>
              <Card className="radius-soft border-border/70 bg-card/80 shadow-card transition hover:-translate-y-1 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="grid h-11 w-11 place-items-center radius-angled bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] text-primary">
                    <LineChart className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium">Real-Time Analytics</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Live event pipelines and dashboards with a measured visual cadence.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="border-t border-border/60 bg-card/20 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="section-rule inline-block text-3xl font-semibold tracking-tight">
                Trusted by security-minded teams
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                From series-A startups to Fortune 500 platforms, the interface is built to feel
                assembled from craft rather than trend.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((t, index) => (
                <Card
                  key={t.name}
                  className={cn(
                    "shadow-card",
                    index === 1 ? "radius-angled translate-y-3" : "radius-soft",
                    index === 2 && "-translate-y-1",
                  )}
                >
                  <CardContent className="p-6">
                    <p className="text-sm leading-relaxed text-foreground/90">“{t.body}”</p>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center radius-soft bg-[color-mix(in_oklab,var(--primary)_18%,transparent)] text-primary text-xs font-semibold">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="panel-handmade radius-soft grid gap-6 border-border/70 bg-card/85 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
            <div>
              <ShieldCheck className="h-10 w-10 text-primary" />
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                Start your secure development journey
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Spin up a workspace and move from analytics to challenge-driven learning without
                crossing into generic dashboard language.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-5">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {["Unlimited labs", "Team workspaces", "SSO & audit logs"].map((i, index) => (
                  <li
                    key={i}
                    className={cn("flex items-center gap-2", index === 1 && "translate-x-2")}
                  >
                    <Check
                      className={cn(
                        "h-3.5 w-3.5",
                        index === 0
                          ? "text-primary"
                          : index === 1
                            ? "text-secondary"
                            : "text-accent",
                      )}
                    />
                    {i}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="w-fit" asChild>
                <Link to="/register">Create your workspace</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
