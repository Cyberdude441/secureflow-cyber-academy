import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";

export function AuthShell({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background page-auth">
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(181,106,60,.18),transparent_70%)] blur-2xl" />
      <div className="absolute right-[-6rem] top-12 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(53,94,59,.14),transparent_68%)] blur-2xl" />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="mb-8 rotate-[-1deg]">
          <Logo />
        </div>
        <div className="w-full max-w-md radius-soft border border-border bg-card/92 p-8 shadow-card">
          <div className="mb-6 h-1 w-20 rounded-full bg-[var(--gradient-primary)]" />
          {children}
        </div>
        {footer && <div className="mt-6 text-sm text-muted-foreground">{footer}</div>}
        <Link to="/" className="mt-4 text-xs text-muted-foreground hover:text-foreground">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
