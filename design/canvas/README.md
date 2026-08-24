# Design Canvas Source

Lightweight source files for the CricScorer screen mockups, authored as
[Claude Design](https://claude.ai/design) Design Components (`.dc.html`).
Each `.dc.html` file is one self-contained artboard (a 390x844 phone-screen
mockup); `canvas.json` lays them out across three canvas pages.

**Live preview (published artifact):**
https://claude.ai/code/artifact/6b34ea03-a748-44d2-83b2-16d573e264fb

## Pages

- **Directions** — `Main.dc.html`, `DirectionB.dc.html`, `DirectionC.dc.html`
  Three visual-direction sketches of the Scoring Dashboard: Dark Stadium
  Broadcast, Clean Daylight Minimal, Grass & Chalk Editorial.
- **Full Flow** — the end-to-end screen flow in the chosen Dark Stadium
  Broadcast direction:
  `SignIn` → `CreateAccount` → `Home` → `TeamSquad` → `MatchSetup` →
  `SelectSquad` → `Scoring` → `MatchCentre` → `Report` → `Analytics` →
  `Tournament` → `ClubAdmin`.
- **Appearance** — `Settings.dc.html` (interactive light/dark theme
  toggle), `HomeLight.dc.html` (the Home screen re-themed light).

## Notes

- These are mockups, not app code — no framework, no state management
  beyond the small interactive toggle in `Settings.dc.html`. Sample data
  throughout (match scores, player names, stats) is placeholder.
- To regenerate the published artifact from these files, use the `design`
  skill's `seed-canvas.mjs` helper with `canvas.json` and all `.dc.html`
  files as `--artboard` arguments, then publish the seeded output with the
  `Artifact` tool.
