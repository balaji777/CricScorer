# 04 - Scoring

## Priority

This is the highest-priority Figma page. It must be completed against the cricket domain engine's real states, not inferred solely from visual preferences.

## Screens and Overlays

1. Scoring dashboard
2. Ball-entry keypad
3. Extras selection
4. Wicket selection
5. Dismissal details
6. Fielder selection
7. Strike/batter change
8. Current-over panel
9. Over completion
10. Bowler change
11. Innings completion
12. Match completion/result
13. Ball history
14. Score correction
15. Undo/correction confirmation
16. Offline mode
17. Sync recovery
18. Sync conflict/review

## Scoring Dashboard Composition

- Match header: score, wickets, overs, target/required runs, live/offline/sync state.
- Batter section: striker, non-striker, runs, balls, strike marker.
- Bowler section: current spell, over, wickets, economy context.
- Current-over ball chips.
- Primary keypad: 0, 1, 2, 3, 4, 6, wicket, extras, undo, more.

## Mandatory Design States

- Legal and illegal delivery entries.
- Wides, no-balls, byes, leg-byes, penalty runs, and overthrows.
- Each dismissal flow, fielder selection, new batter, and strike implications.
- End-of-over and end-of-innings transitions.
- Pending local event, synced event, retrying event, failed event, and conflict state.
- Correction of a historical ball with explicit downstream-recalculation communication.

## Primary Prototype

`Start Innings -> Score Ball -> Extras/Wicket when needed -> New Batter -> End Over -> End Innings -> Result`

## Handoff Notes

- The majority of deliveries must be recordable in one or two taps.
- Wicket feedback should take approximately 300-500 ms and must not block the next required action.
- Treat offline and sync status as first-class visual information, never a hidden technical detail.
