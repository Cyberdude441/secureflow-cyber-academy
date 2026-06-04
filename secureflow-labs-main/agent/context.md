# Architecture Overview

SecureFlow is a TanStack Start + React application with route-driven lab pages and local-only persistence for all simulated security scenarios.

## Challenge Engine

- Scenario pages live under `src/routes/labs/*` and `src/routes/_app.scenarios.*.tsx`.
- Labs are intentionally unsafe in a controlled way so learners can observe vulnerable behavior without any real backend collection.
- `src/components/security/SafeVsVulnerable.tsx` provides side-by-side secure and insecure snippets.
- `src/components/challenges/HintSystem.tsx` provides the 3-tier hint flow with localStorage-backed reveal state.
- `src/components/challenges/CodeReviewChallenge.tsx` powers SQLi source review mode with vulnerable-line selection and exploit unlock messaging.

## Progression System

- `src/lib/progression.ts` stores XP, level, completed challenges, unlocked labs, and basic stats in `localStorage`.
- XP is awarded and deducted locally only.
- `src/routes/_app.dashboard.tsx` reads capture and progression-adjacent state for the dashboard surface.

## Achievement System

- `src/lib/achievements.ts` stores unlocked achievement names in `localStorage`.
- Challenge completion and code review validation can unlock achievements.
- `src/routes/profile.me.tsx` displays current level, XP, and achievement list.

## Attacker Capture System

- `src/lib/attackerCapture.ts` stores simulated cookie/capture records in `localStorage`.
- XSS labs and the attacker panel share the same capture store.
- The dashboard shows recent captures and links to the attacker panel.

## Route Structure

- App shell and utility routes live under `src/routes/_app.*.tsx`.
- Scenario hub routes live under `src/routes/_app.scenarios.*.tsx`.
- Lab routes live under `src/routes/labs/*`.
- Core informational pages include `src/routes/profile.me.tsx`, `src/routes/roadmap.tsx`, and `src/routes/assessment.tsx`.