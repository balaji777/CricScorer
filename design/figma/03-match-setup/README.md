# 03 - Match Setup

## Screens

1. Create match
2. Select teams
3. Select squads
4. Assign captains and wicketkeepers
5. Toss
6. Match format
7. Match settings
8. Revised-target/DLS settings, when supported
9. Match confirmation
10. Start-innings confirmation

## Required Configuration States

- Tournament versus open match.
- Wickets, balls per over (4-8), last-man-standing, enabled extras, 100-ball format, max bowler overs, powerplay rules, and target/result settings.
- Incomplete squad, invalid player role, duplicate player, unsupported rule combination, and unsaved setup changes.
- Match start when offline, online, and with pending changes.

## Primary Prototype

`Create Match -> Select Teams -> Select Players -> Toss -> Configure Rules -> Start Innings`

## Handoff Notes

- Split complex rules across logical sheets rather than a long form.
- Present a clear final summary so scorers can identify configuration mistakes before the first ball.
