# Figma Screen Blueprint

## Status

**Planning complete - awaiting approval before Figma creation.**

This folder holds the screen inventory, component requirements, and build sequence for the Cricket Scoring App. The actual Figma file should be assembled only after approval, using a design-system-first workflow and reusable component instances.

## Proposed Figma File Structure

| Figma page | Local planning folder | Purpose |
| --- | --- | --- |
| `00 - Foundations` | `00-foundations` | Tokens, typography, reusable components, icons, states |
| `01 - Account & Home` | `01-account-home` | Authentication, profile, dashboard, search, notifications |
| `02 - Team & Player` | `02-team-player` | Teams, squads, player profiles, comparisons |
| `03 - Match Setup` | `03-match-setup` | Create match, squads, toss, match rules |
| `04 - Scoring` | `04-scoring` | Offline-first ball-by-ball scorer workflow |
| `05 - Match Centre` | `05-match-centre` | Live viewer, scorecard, sharing, reports |
| `06 - Analytics` | `06-analytics` | Match, player, and team insights |
| `07 - Tournament` | `07-tournament` | Tournament setup, fixtures, points, NRR |
| `08 - Club & Admin` | `08-club-admin` | Club administration, roles, settings, support |
| `09 - Prototypes & QA` | `09-prototypes-qa` | Critical prototypes, state coverage, design QA |

## Screen Build Order

1. Foundations and reusable scoring components
2. Match setup and the core scorer flow
3. Match centre and live viewer
4. Account, home, team, and player management
5. Analytics and tournaments
6. Club/admin and final prototypes

This order follows the delivery plan: validate the scorer and its cricket domain workflow before expanding feature breadth.

## Build Rules for the Approved Figma Work

- Create variables/tokens and component variants before screen assembly.
- Use reusable components and instances for repeated UI; do not draw repeated controls as one-off frames.
- Treat the scoring screen as a speed-first workflow: a normal delivery should take one or two taps.
- Design all important loading, empty, error, offline, sync, disabled, success, and permission states.
- Keep rich motion for the viewer experience; scorer motion must remain brief and non-blocking.
- Validate each screen at mobile widths and include accessibility annotations for contrast, touch targets, and text scaling.

## Approval Needed

Approve this blueprint to proceed with creating the Figma file/pages and building the screens in the order above. Before creation, the remaining inputs are the target Figma file or permission to create a new one, plus any brand assets (logo, colours, typeface, team imagery).
