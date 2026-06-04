import { Card, CardContent } from "@/components/ui/card";
import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  trend = "up",
}: {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
  trend?: "up" | "down";
}) {
  return (
    <Card className="border-border/60 bg-card/60 shadow-card transition hover:border-primary/40">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-semibold tracking-tight">{value}</span>
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-xs font-medium",
              trend === "up" ? "text-success" : "text-destructive",
            )}
          >
            {trend === "up" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
            {delta}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
