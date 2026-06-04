import { isSupabaseConfigured, supabase, supabaseDashboardSource } from "@/lib/supabase";
import { getSiteScenariosCount } from "@/lib/site-scenarios";

export type DashboardMetric = {
  label: string;
  value: string;
  delta: string;
  trend?: "up" | "down";
  icon?: "users" | "file-text" | "message-square" | "dollar-sign";
};

export type DashboardTrafficSeries = Partial<
  Record<"1D" | "7D" | "30D" | "90D", { subtitle: string; data: number[] }>
>;

export type DashboardOverview = {
  metrics: DashboardMetric[];
  traffic: {
    title: string;
    subtitle?: string;
    series: DashboardTrafficSeries;
  };
  notifications: { title: string; desc: string; time: string }[];
  activity: { who: string; what: string; when: string; tag: string }[];
};

type DashboardOverviewRow = {
  metrics?: DashboardMetric[] | null;
  traffic?: { title?: string; subtitle?: string; series?: DashboardTrafficSeries } | null;
  notifications?: DashboardOverview["notifications"] | null;
  activity?: DashboardOverview["activity"] | null;
};

const emptyOverview: DashboardOverview = {
  metrics: [],
  traffic: {
    title: "Traffic overview",
    subtitle: "Live data not configured",
    series: {},
  },
  notifications: [],
  activity: [],
};

export async function loadDashboardOverview(): Promise<DashboardOverview | null> {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const { data, error } = await supabase.from(supabaseDashboardSource).select("*").maybeSingle();

  if (error) {
    console.warn(`Supabase dashboard source "${supabaseDashboardSource}" is unavailable.`, error);
    return emptyOverview;
  }

  if (!data) {
    return emptyOverview;
  }

  const raw = data as any;

  // If the row already matches the JSONB contract AND contains data, use it directly
  if ((Array.isArray(raw?.metrics) && raw.metrics.length > 0) || raw?.traffic?.series) {
    const row = raw as DashboardOverviewRow;
    return {
      metrics: Array.isArray(row.metrics) ? row.metrics : [],
      traffic: {
        title: row.traffic?.title || "Traffic overview",
        subtitle: row.traffic?.subtitle,
        series: row.traffic?.series ?? {},
      },
      notifications: Array.isArray(row.notifications) ? row.notifications : [],
      activity: Array.isArray(row.activity) ? row.activity : [],
    };
  }

  // Fallback: handle simple numeric columns (legacy or manually-created table)
  // e.g. columns: total_users, total_scenarios, completed_labs, total_posts
  const metrics: DashboardMetric[] = [];
  const coerceNumber = (v: any) => {
    if (typeof v === "number") return v;
    if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))) return Number(v);
    return null;
  };

  const tu = coerceNumber(raw?.total_users);
  if (tu !== null) metrics.push({ label: "Total users", value: String(tu), delta: "0", icon: "users" });

  const ts = coerceNumber(raw?.total_scenarios);
  if (ts !== null) metrics.push({ label: "Total scenarios", value: String(ts), delta: "0", icon: "file-text" });

  const cl = coerceNumber(raw?.completed_labs);
  if (cl !== null) metrics.push({ label: "Completed labs", value: String(cl), delta: "0", icon: "message-square" });

  const tp = coerceNumber(raw?.total_posts);
  if (tp !== null) metrics.push({ label: "Total posts", value: String(tp), delta: "0", icon: "file-text" });

  const totalSample = Number(tu ?? ts ?? cl ?? tp ?? 0);

  const series = {
    "1D": { subtitle: "1 day", data: [totalSample] },
    "7D": { subtitle: "7 days", data: [totalSample] },
    "30D": { subtitle: "30 days", data: [totalSample] },
    "90D": { subtitle: "90 days", data: [totalSample] },
  } as DashboardTrafficSeries;

  // If total_scenarios is zero but a `scenarios` table exists, try to get an accurate count
  try {
    // If supabase is not configured or the returned value is 0/null, fallback to site-known scenarios
    // Try Supabase count if available; otherwise or if it fails, fallback to site-known scenarios
    let usedCount: number | null = null;
    if (supabase) {
      try {
        const { count, error: countErr } = await supabase.from("scenarios").select("id", { count: "exact", head: true });
        if (!countErr && typeof count === "number" && count > 0) {
          usedCount = count;
        }
      } catch (e) {
        // ignore — we'll fallback to local count below
      }
    }

    if (usedCount === null) {
      usedCount = getSiteScenariosCount();
    }

    if (typeof usedCount === "number") {
      const existingIndex = metrics.findIndex((m) => m.label === "Total scenarios");
      const valueStr = String(usedCount);
      if (existingIndex >= 0) metrics[existingIndex].value = valueStr;
      else metrics.push({ label: "Total scenarios", value: valueStr, delta: "0", icon: "file-text" });
    }
  } catch (e) {
    // ignore fallback errors — these are non-critical
    // eslint-disable-next-line no-console
    console.debug("scenarios count fallback failed", e);
  }

  return {
    metrics,
    traffic: {
      title: "Traffic overview",
      subtitle: metrics.length ? "Imported from simple table" : "Live data not configured",
      series,
    },
    notifications: [],
    activity: [],
  };
}
