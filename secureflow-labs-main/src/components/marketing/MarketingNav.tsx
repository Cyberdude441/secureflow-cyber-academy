import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-8 rounded-full border border-border/70 bg-card/80 px-4 py-2 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#testimonials" className="hover:text-foreground transition-colors">
            Customers
          </a>
          <Link to="/scenarios" className="hover:text-foreground transition-colors">
            Challenges
          </Link>
          <a href="#" className="hover:text-foreground transition-colors">
            Docs
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/login">Sign in</Link>
          </Button>
          <Button size="sm" asChild>
            <Link to="/register">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">
            The modern analytics platform for security-minded teams.
          </p>
        </div>
        {[
          { title: "Product", links: ["Docs", "API", "Changelog", "Pricing"] },
          { title: "Company", links: ["About", "Blog", "Careers", "Customers"] },
          { title: "Legal", links: ["Privacy Policy", "Terms", "Security", "Support"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-medium text-foreground">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-foreground transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SecureFlow Analytics, Inc. All rights reserved.
      </div>
    </footer>
  );
}
