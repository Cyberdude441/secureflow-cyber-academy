create table if not exists public.dashboard_overview (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  metrics jsonb not null default '[]'::jsonb,
  traffic jsonb not null default '{"title":"Traffic overview","subtitle":"","series":{}}'::jsonb,
  notifications jsonb not null default '[]'::jsonb,
  activity jsonb not null default '[]'::jsonb
);

alter table public.dashboard_overview enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'dashboard_overview'
      and policyname = 'Allow read access to dashboard overview'
  ) then
    create policy "Allow read access to dashboard overview"
      on public.dashboard_overview
      for select
      using (true);
  end if;
end $$;

insert into public.dashboard_overview (metrics, traffic, notifications, activity)
values (
  '[
    {"label":"Active Users","value":"24,318","delta":"+12.4%","trend":"up","icon":"users"},
    {"label":"Blog Posts","value":"1,204","delta":"+3.1%","trend":"up","icon":"file-text"},
    {"label":"Comments","value":"8,912","delta":"+18.0%","trend":"up","icon":"message-square"},
    {"label":"Revenue","value":"$184.2K","delta":"-2.1%","trend":"down","icon":"dollar-sign"}
  ]'::jsonb,
  '{
    "title":"Traffic overview",
    "subtitle":"Last 30 days",
    "series": {
      "1D": {"subtitle":"Intraday traffic","data":[18,22,20,28,26,31,29,35,38,36,42,40]},
      "7D": {"subtitle":"Last 7 days","data":[36,41,39,48,52,57,61]},
      "30D": {"subtitle":"Last 30 days","data":[42,55,48,70,65,82,78,90,85,102,95,120,115,130,124,142,138,155,148,170,162,188,175,200,192,215,208,230,222,248]},
      "90D": {"subtitle":"Last 90 days","data":[58,61,63,59,66,70,68,72,75,71,78,80,82,79,85,88,91,89,94,97,101,99,104,108,106,112,115,118,121,124,127,125,130,134,136,139]}
    }
  }'::jsonb,
  '[
    {"title":"New challenge available","desc":"Blind time-based injection is live.","time":"Just now"},
    {"title":"Weekly digest","desc":"Your team completed 24 labs this week.","time":"2h"},
    {"title":"Plan upgraded","desc":"You\'re now on the Team plan.","time":"Yesterday"}
  ]'::jsonb,
  '[
    {"who":"Priya S.","what":"published a new post","when":"2m ago","tag":"blog"},
    {"who":"Marcus L.","what":"completed SQLi Login Bypass","when":"12m ago","tag":"lab"},
    {"who":"Sara O.","what":"added 3 users to Admins","when":"1h ago","tag":"admin"},
    {"who":"Devon K.","what":"commented on “Auth flow”","when":"3h ago","tag":"comment"},
    {"who":"Maya R.","what":"rotated API keys","when":"Yesterday","tag":"security"}
  ]'::jsonb
)
on conflict do nothing;
