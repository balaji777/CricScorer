# CricScorer (mobile)

React Native app for CricScorer, built with [Expo](https://expo.dev) and
file-based routing ([expo-router](https://docs.expo.dev/router/introduction)).
Screens are designed first as mockups in [`../design/canvas`](../design/canvas)
and then implemented here.

## Status

- **Sign In** (`src/screens/SignInScreen.tsx`) — implemented, matches
  `design/canvas/SignIn.dc.html`. Auth isn't wired to a backend yet
  (see `src/services/auth.ts`) — submitting shows a clear "not connected"
  error instead of faking success or a wrong-password response.
- **Create Account** — placeholder only (`src/screens/CreateAccountScreen.tsx`).
- Everything else in the planned flow (Home, Team & Squad, Scoring, ...) —
  not started.

## Get started

```bash
npm install
npx expo start        # then press 'w' for web, or scan the QR code with Expo Go
```

Routes live under `src/app/`. `src/theme/tokens.ts` holds the color/type
tokens mirrored from the design canvas — keep both in sync when either
changes.

## Other setup steps

- Lint: `npm run lint` (ESLint, configured via `eslint-config-expo`)
- Type-check: `npx tsc --noEmit`
- Unit testing isn't set up yet — see ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
  when it's needed.

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction)
