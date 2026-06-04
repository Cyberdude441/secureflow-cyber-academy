import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/_app/blog")({ component: BlogList });

const posts = [
  {
    id: "auth-flow",
    title: "Designing a hardened authentication flow",
    tag: "Security",
    author: "Priya Shah",
    time: "5 min read",
    color: "from-blue-500/30 to-purple-500/30",
  },
  {
    id: "sqli-101",
    title: "SQL Injection 101: from theory to defense",
    tag: "Tutorial",
    author: "Marcus Lee",
    time: "8 min read",
    color: "from-emerald-500/30 to-teal-500/30",
  },
  {
    id: "obs-stack",
    title: "Building an observability stack on a budget",
    tag: "Engineering",
    author: "Sara Okafor",
    time: "12 min read",
    color: "from-orange-500/30 to-rose-500/30",
  },
  {
    id: "rls-deep",
    title: "A deep dive into row-level security",
    tag: "Database",
    author: "Devon Kim",
    time: "10 min read",
    color: "from-violet-500/30 to-fuchsia-500/30",
  },
  {
    id: "rate-limit",
    title: "Rate limiting patterns for edge runtimes",
    tag: "Backend",
    author: "Maya Rivera",
    time: "6 min read",
    color: "from-cyan-500/30 to-sky-500/30",
  },
  {
    id: "csp",
    title: "Content Security Policy without the headaches",
    tag: "Security",
    author: "Jules Park",
    time: "7 min read",
    color: "from-amber-500/30 to-yellow-500/30",
  },
];

function BlogList() {
  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "Blog" }]} />
      <PageHeader
        title="Blog"
        description="Insights from the SecureFlow engineering team."
        action={
          <Button>
            <Plus className="mr-1.5 h-4 w-4" /> New post
          </Button>
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search posts..." />
        </div>
        {["All", "Security", "Tutorial", "Engineering", "Backend"].map((t, i) => (
          <Button key={t} variant={i === 0 ? "default" : "outline"} size="sm">
            {t}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.id} to="/blog/$postId" params={{ postId: p.id }}>
            <Card className="group h-full overflow-hidden border-border/60 bg-card/60 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40">
              <div className={`h-40 bg-gradient-to-br ${p.color}`} />
              <CardContent className="p-5">
                <Badge variant="secondary" className="mb-3">
                  {p.tag}
                </Badge>
                <h3 className="font-medium leading-snug group-hover:text-primary transition">
                  {p.title}
                </h3>
                <div className="mt-4 flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-[10px] bg-primary/20 text-primary">
                      {p.author
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">
                    {p.author} · {p.time}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2">
        <Button variant="outline" size="icon">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {[1, 2, 3].map((n) => (
          <Button key={n} variant={n === 1 ? "default" : "outline"} size="sm" className="w-9">
            {n}
          </Button>
        ))}
        <Button variant="outline" size="icon">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
