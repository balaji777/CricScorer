# 00 - Foundations

## Objective

Create the shared visual system before any production screen is assembled.

## Required Figma Assets

### Variables and styles

- Semantic colours: background, surface, elevated surface, primary, secondary, success, warning, error, live, text primary/secondary, disabled, Team A, Team B.
- Typography: display score, score heading, section heading, body, caption, stat number, ball indicator, button label.
- Layout tokens: spacing, grid, radius, elevation, border, touch-target, and motion-duration values.
- Effects: card elevation, modal elevation, focus state, and live-event emphasis.

### Component library

- App bar, bottom navigation, tabs, buttons, icon buttons, inputs, dropdowns, chips, avatars, badges, cards, bottom sheets, dialogs, toasts, tables, charts, loaders, empty/error states.
- Cricket components: score header, team badge, batter card, bowler card, score keypad, extras sheet, wicket sheet, ball chip, current-over row, scorecard row, partnership card, stat card, live indicator, offline indicator, sync status, match card, tournament table.

### Essential variants

- Button: default, pressed, disabled, loading, success.
- Ball chip: dot, 1, 2, 3, 4, 6, wide, no-ball, bye, leg-bye, wicket.
- Sync status: synced, pending, offline, retrying, failed, conflict.
- Match state: upcoming, live, innings break, complete, abandoned, no result.

## Exit Criteria

- Tokens and reusable components exist with documented variants.
- No target screen needs hard-coded visual values where a system token applies.
- The scoring components have all core states ready for composition.
