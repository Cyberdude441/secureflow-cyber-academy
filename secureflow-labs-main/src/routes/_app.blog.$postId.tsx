import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/_app/blog/$postId")({ component: BlogPost });

const related = [
  { id: "sqli-101", title: "SQL Injection 101: from theory to defense" },
  { id: "rls-deep", title: "A deep dive into row-level security" },
  { id: "csp", title: "Content Security Policy without the headaches" },
];

const comments = [
  {
    who: "Marcus Lee",
    when: "2h ago",
    body: "Great breakdown. We just rolled out short-lived sessions following a similar pattern.",
  },
  {
    who: "Sara Okafor",
    when: "Yesterday",
    body: "Curious how you handle session invalidation on password reset — same approach?",
  },
];

function BlogPost() {
  const { postId } = Route.useParams();
  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/dashboard" },
          { label: "Blog", to: "/blog" },
          { label: postId },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <article>
          <div className="h-64 rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-border" />
          <div className="mt-6 flex items-center gap-2">
            <Badge variant="secondary">Security</Badge>
            <span className="text-xs text-muted-foreground">5 min read · Jan 12, 2026</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Designing a hardened authentication flow
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary/20 text-primary text-xs">PS</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p className="font-medium">Priya Shah</p>
              <p className="text-xs text-muted-foreground">Staff Engineer</p>
            </div>
          </div>

          <div className="prose prose-invert mt-8 max-w-none text-foreground/90 space-y-4">
            <p>
              Authentication is the front door of your application. Get it wrong and everything else
              becomes irrelevant. In this post we walk through the building blocks of a modern,
              hardened auth flow that scales from prototype to production.
            </p>
            <h2 className="text-xl font-semibold mt-6">Threat model first</h2>
            <p>
              Before reaching for libraries, write down what you're defending against — credential
              stuffing, session fixation, token replay — and the tradeoffs you're willing to make.
              The threat model should drive every implementation decision that follows.
            </p>
            <h2 className="text-xl font-semibold mt-6">Short-lived sessions</h2>
            <p>
              Long-lived bearer tokens are convenient and dangerous. Pair short access tokens with
              refresh tokens stored in httpOnly cookies, and rotate aggressively.
            </p>
          </div>

          <section className="mt-12">
            <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
            <Card className="mt-4 border-border/60 bg-card/60">
              <CardContent className="p-4 space-y-3">
                <Textarea placeholder="Add to the discussion..." rows={3} />
                <div className="flex justify-end">
                  <Button size="sm">Post comment</Button>
                </div>
              </CardContent>
            </Card>
            <div className="mt-6 space-y-4">
              {comments.map((c, i) => (
                <Card key={i} className="border-border/60 bg-card/40">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-7 w-7">
                        <AvatarFallback className="text-[10px] bg-primary/20 text-primary">
                          {c.who
                            .split(" ")
                            .map((w) => w[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{c.who}</span>
                      <span className="text-xs text-muted-foreground">· {c.when}</span>
                    </div>
                    <p className="mt-2 text-sm text-foreground/90">{c.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </article>

        <aside className="space-y-4">
          <Card className="border-border/60 bg-card/60">
            <CardContent className="p-4">
              <h4 className="text-sm font-semibold">Related posts</h4>
              <ul className="mt-3 space-y-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      to="/blog/$postId"
                      params={{ postId: r.id }}
                      className="text-sm text-foreground/90 hover:text-primary transition"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
