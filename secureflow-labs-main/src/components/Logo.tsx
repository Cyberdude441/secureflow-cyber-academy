import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="flex items-center gap-2 group">
      <div className="relative grid h-9 w-9 place-items-center radius-angled border border-border/70 bg-[linear-gradient(145deg,var(--primary),var(--secondary))] shadow-glow">
        <div className="absolute inset-[5px] rounded-[0.65rem_0.9rem_0.7rem_0.85rem] border border-white/10" />
        <Shield className="relative h-4.5 w-4.5 text-primary-foreground" strokeWidth={2.4} />
      </div>
      <span className="font-semibold tracking-tight text-foreground">
        SecureFlow<span className="text-muted-foreground font-normal"> Analytics</span>
      </span>
    </Link>
  );
}
