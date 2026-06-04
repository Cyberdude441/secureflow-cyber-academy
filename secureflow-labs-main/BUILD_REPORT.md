# Build Report

## Build Status

- Status: Success
- Command: `npm run build`
- Notes: Vite completed both client and SSR builds successfully.

## Routes Created / Updated

- `src/routes/labs/index.tsx`
- `src/routes/labs/xss/reflected.tsx`
- `src/routes/labs/xss/stored.tsx`
- `src/routes/labs/xss/dom.tsx`
- `src/routes/labs/xss/attacker-panel.tsx`
- `src/routes/labs/xss/csp-demo.tsx`
- `src/routes/labs/csrf/basic.tsx`
- `src/routes/labs/csrf/delete-post.tsx`
- `src/routes/_app.scenarios.login-bypass.tsx`
- `src/routes/_app.scenarios.union.tsx`
- `src/routes/_app.dashboard.tsx`
- `src/routes/profile.me.tsx`
- `src/routes/roadmap.tsx`

## Components Created / Updated

- `src/components/challenges/CodeReviewChallenge.tsx`
- `src/components/challenges/HintSystem.tsx`
- `src/components/security/SafeVsVulnerable.tsx`
- `src/components/dashboard/AnalyticsChart.tsx`
- `src/lib/progression.ts`
- `src/lib/attackerCapture.ts`
- `src/lib/achievements.ts`

## Tests Status

- `npm test`: passed
- Total tests: 12
- Total test files: 6

## Remaining Issues

- Non-blocking build warning remains in `src/routes/labs/xss/csp-demo.tsx` because the page intentionally uses a controlled `eval` example for the CSP demo.