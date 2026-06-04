import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const periods = ["1D", "7D", "30D", "90D"] as const;

const periodSeries: Record<(typeof periods)[number], { subtitle: string; data: number[] }> = {
  "1D": {
    subtitle: "Intraday traffic",
    data: [18, 22, 20, 28, 26, 31, 29, 35, 38, 36, 42, 40],
  },
  "7D": {
    subtitle: "Last 7 days",
    data: [36, 41, 39, 48, 52, 57, 61],
  },
  "30D": {
    subtitle: "Last 30 days",
    data: [
      42, 55, 48, 70, 65, 82, 78, 90, 85, 102, 95, 120, 115, 130, 124, 142, 138, 155, 148, 170,
      162, 188, 175, 200, 192, 215, 208, 230, 222, 248,
    ],
  },
  "90D": {
    subtitle: "Last 90 days",
    data: [
      58, 61, 63, 59, 66, 70, 68, 72, 75, 71, 78, 80, 82, 79, 85, 88, 91, 89, 94, 97, 101, 99,
      104, 108, 106, 112, 115, 118, 121, 124, 127, 125, 130, 134, 136, 139,
    ],
  },
};

function buildPath(values: number[], w = 600, h = 180) {
  // Defensive: filter non-numeric entries and coerce to numbers
  const nums = (values || []).map((v) => (typeof v === "number" ? v : Number(v))).filter((n) => Number.isFinite(n));

  if (nums.length === 0) {
    return { line: "", area: "" };
  }

  if (nums.length === 1) {
    // Single point: draw a tiny flat line in the middle
    const x = w / 2;
    const y = h / 2;
    const line = `M${x.toFixed(1)},${y.toFixed(1)} L${(x + 1).toFixed(1)},${y.toFixed(1)}`;
    const area = `${line} L${w},${h} L0,${h} Z`;
    return { line, area };
  }

  const max = Math.max(...nums);
  const min = Math.min(...nums);
  const range = max - min || 1;
  const step = w / (nums.length - 1);
  const points = nums.map((v, i) => [i * step, h - ((v - min) / range) * (h - 20) - 10] as const);
  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;
  return { line, area };
}

export function AnalyticsChart({
  title = "Traffic overview",
  subtitle = "Last 30 days",
  data,
  series,
}: {
  title?: string;
  subtitle?: string;
  data?: number[];
  series?: Partial<Record<(typeof periods)[number], { subtitle: string; data: number[] }>>;
}) {
  const [activePeriod, setActivePeriod] = useState<(typeof periods)[number]>("30D");

  const chartData = useMemo(
    () => {
      if (series) {
        return series[activePeriod] ?? series["30D"] ?? { subtitle, data: data ?? [] };
      }

      if (data) {
        return { subtitle, data };
      }

      return periodSeries[activePeriod];
    },
    [activePeriod, data, series, subtitle],
  );

  const { line, area } = buildPath(chartData.data);
  return (
    <Card className="border-border/60 bg-card/60 shadow-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base">{title}</CardTitle>
          <p className="text-xs text-muted-foreground">{chartData.subtitle}</p>
        </div>
        <div className="flex gap-1 radius-soft border border-border bg-card p-0.5 text-xs">
          {periods.map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setActivePeriod(period)}
              className={`px-2.5 py-1 radius-soft ${
                activePeriod === period
                  ? "bg-[color-mix(in_oklab,var(--primary)_15%,transparent)] text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <svg viewBox="0 0 600 180" className="w-full h-48">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.55 0.16 50)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="oklch(0.41 0.09 145)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1="0"
              x2="600"
              y1={i * 45 + 10}
              y2={i * 45 + 10}
              stroke="oklch(0.83 0.01 92)"
              strokeDasharray="4 4"
            />
          ))}
          <path d={area} fill="url(#areaGrad)" />
          <path
            d={line}
            fill="none"
            stroke="oklch(0.55 0.16 50)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </CardContent>
    </Card>
  );
}
