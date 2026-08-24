# Cricket Scoring App - Phase-Wise Delivery Plan

## Purpose

This plan converts the supplied STUMPS product analysis into a practical delivery roadmap for a new cricket scoring application. It uses publicly documented feature ideas as reference only; it does not assume access to STUMPS source code, data model, or internal implementation.

## Product and Technical Direction

- **Primary goal:** fast, accurate, offline-capable ball-by-ball scoring with reliable scorecards and live updates.
- **Recommended MVP stack:** Flutter/Dart, Drift/SQLite, Supabase (PostgreSQL, Auth, Storage, Realtime), Firebase Cloud Messaging/APNs, Crashlytics, GitHub Actions, and Figma.
- **Scale path:** add a NestJS API, Redis, background workers, and managed containers only when live traffic or reporting workload requires them.
- **Architecture rule:** cricket rules must not live in UI code. Use an authoritative delivery-event stream:

  `Delivery Event -> Innings State -> Match State -> Scorecard -> Statistics -> Tournament -> Live Broadcast`

Every event needs a unique `clientEventId` for safe retries, deduplication, auditability, and offline synchronization.

## Delivery Principles

- Build the cricket domain engine before the scoring screen.
- Persist every delivery locally before treating it as scored.
- Derive scorecards, statistics, NRR, and reports from delivery history instead of storing only totals.
- Keep scorer interactions to one or two taps wherever possible; visual effects must never delay scoring.
- Release in usable vertical slices, with a testable pilot after the core scoring flow.

## Phase 0 - Discovery, Rules, and Delivery Foundations

**Objective:** remove ambiguity from the cricket rules, product scope, and delivery workflow before implementation.

### Scope

- Confirm personas: scorer, captain, player, team manager, organiser, club administrator, viewer, official, and platform administrator.
- Map the critical journeys: onboarding, create team/player, create match, toss, select squad, score an innings, correct a ball, publish live score, finish match, and review scorecard.
- Define MVP boundaries from the P0 backlog; record P1-P3 features as deferred backlog.
- Produce a cricket rules catalogue covering legal deliveries, extras, dismissals, strike changes, innings completion, results, ties, no result, and configurable balls/wickets.
- Define correction, audit, undo/redo, and conflict-resolution policies.
- Establish a requirement traceability matrix:

  `Requirement -> Figma screen -> API/domain operation -> unit test -> integration test -> system test -> UAT`

### Deliverables and exit criteria

- Approved product requirements document and prioritized backlog.
- Cricket rules decision log, including edge cases needing umpire/domain review.
- Initial event contract for `BALL_RECORDED` and correction events.
- Risk register for offline sync, data integrity, DLS, NRR, and live scale.
- Phase 1 acceptance criteria agreed with product and cricket-domain stakeholders.

## Phase 1 - Design System, Project Setup, and Security Base

**Objective:** create a maintainable delivery foundation and reusable UI language.

### Scope

- Set up Flutter app, Supabase projects/environments, GitHub repository conventions, CI, code quality checks, test reporting, error tracking, and configuration management.
- Implement authentication, sessions, initial role-based access control, profile management, and device-management requirements.
- Create database migrations and the first core entities: users, organisations, organisation members, teams, players, team members, matches, and audit logs.
- Establish API/error conventions, structured logging, analytics events, backup approach, and feature-flag policy.
- Build the Figma design system: semantic colour, typography, spacing, radius, elevation, icons, form controls, cards, tables, sheets, dialogs, toasts, loading/error/empty states, and offline/sync indicators.
- Prototype the navigation shell and essential account/team setup screens.

### Exit criteria

- A new user can authenticate and access permitted organisation/team data.
- CI runs formatting, static analysis, unit tests, and build validation on every pull request.
- Figma component library is ready for scoring-screen and match-flow design.
- Security baseline covers authorization checks, input validation, token handling, and audit logging.

## Phase 2 - Cricket Domain Engine

**Objective:** implement and prove the authoritative scoring engine independently of UI and network state.

### Scope

- Model matches, teams, squads, toss, innings, overs, deliveries, extras, wickets, batters, bowlers, partnerships, fall of wickets, and results.
- Implement immutable delivery events and a deterministic state reducer.
- Implement legal/illegal delivery handling for runs, wides, no-balls, byes, leg-byes, penalty runs, overthrows, and wicket-plus-extra combinations.
- Implement standard dismissals plus Retired Out, Obstructing the Field, Hit the Ball Twice, and Timed Out; support Retired Hurt workflow.
- Implement strike rotation, end-of-over swap, new-batter selection, bowler changes, configurable 4-8 ball overs, wickets, and last-man-standing rules.
- Implement result calculation for target reached, loss, tie, manual result, run-rate result, no result, abandoned matches, and Super Over foundation.
- Create materialized/derived scorecard and basic statistics projections.

### Test gate

- Domain/scoring coverage >= 90%; critical calculation modules >= 95%.
- Automated rule suite includes every documented extras, dismissal, delivery-legality, strike, match-state, and correction scenario.
- Independent manual score sheets validate representative completed innings and matches.
- Replaying the same event history always produces the same scorecard and statistics.

### Exit criteria

- The domain engine can score and correct a complete match through APIs/tests without a mobile UI.
- No duplicate event may change a score twice.
- A correction recomputes all dependent scorecard data consistently.

## Phase 3 - Core Scorer Experience and Offline-First MVP

**Objective:** deliver the fastest reliable workflow for a scorer to run a match without depending on connectivity.

### Scope

- Build match creation, team selection, squad selection, format/rules configuration, toss, and innings start.
- Build the scoring dashboard with score header, batter/bowler cards, current-over view, one-tap run keypad, extras, wicket/dismissal/fielder flows, batter change, and bowler change.
- Build ball history, undo/review/correction controls, over completion, innings completion, match completion, and full scorecard.
- Persist all scoring events in Drift/SQLite before network submission.
- Implement local scorecard/state recovery after app restart or crash.
- Add sync queue, sync status, retries, idempotent upload, duplicate protection, reconnect, and user-visible recovery outcomes.
- Complete Figma designs and prototype for:

  `Create Match -> Toss -> Select Players -> Start Innings -> Score Ball -> Wicket -> New Batter -> End Over -> End Innings -> Result`

### Test gate

- Offline scoring, phone/app restart, reconnection, duplicate requests, partial sync, and out-of-order-event tests pass.
- Core mobile functional tests cover a complete scoring flow and a correction flow.
- Scoring tasks meet agreed speed and usability targets with test scorers.

### Exit criteria

- A scorer can complete a local match offline, recover from restart, sync it later, and obtain an accurate scorecard.
- No P0 scoring or data-loss defect remains open.

## Phase 4 - Live Scores, Sharing, and Pilot Release

**Objective:** make completed and in-progress matches useful to viewers while validating the core product with real scorers.

### Scope

- Implement secure server sync endpoints and authoritative event ordering.
- Publish live score updates through Supabase Realtime; add reconnect and latest-state recovery for viewers.
- Build viewer match screens: live score, scorecard, ball-by-ball, partnerships, fall of wickets, match result, and shareable match link.
- Add score-summary/share graphics, match reports/PDF foundation, notifications for match start, wickets, and result, and stop-live-broadcast controls.
- Instrument reliability, scoring latency, sync failures, viewer connection churn, and crash metrics.
- Run a limited pilot across connectivity conditions, device types, formats, and scorer experience levels.

### Test gate

- Live-viewer tests validate 10, 100, and pilot-target concurrent viewers.
- Viewer reconnect always retrieves the latest authoritative state.
- Pilot UAT confirms scorecards match manual score sheets and offline sync causes no data loss.

### Exit criteria

- Pilot users can score, share, and view a live match end-to-end.
- Pilot feedback, defects, support issues, and operational metrics are reviewed before expansion.

## Phase 5 - Statistics, Analytics, and Reporting

**Objective:** turn delivery history into trusted player, team, and match insights.

### Scope

- Implement player and team profiles, career/recent/year-wise/match-wise statistics, and format/ball-type filters.
- Implement batting and bowling statistics, dot balls, boundaries, economy, strike rate, partnerships, fall of wickets, and MVP/Super Stars rules.
- Add match insights: wagon wheel, over comparison, runs comparison, head-to-head, and shareable graphical summaries.
- Add PDF match reports and report/export jobs with object-storage lifecycle handling.
- Validate that correction events recalculate every downstream statistic and analytic view.

### Test gate

- Statistics are reconciled against independently calculated reference matches.
- Report generation is verified for correctness, performance, and layout across target devices.
- Analytics tests cover correction replay and historical-score import where supported.

### Exit criteria

- All analytics derive from the same authoritative event history as the scorecard.
- Reports and graphics are accurate, shareable, and recover safely from job failures.

## Phase 6 - Tournaments and Competition Management

**Objective:** support tournament organisers from setup to standings and reporting.

### Scope

- Implement tournaments, groups, teams, fixtures, match association, match movement between groups/types, and configurable ball types.
- Implement automatic and manual points rules including wins, losses, ties, no result, custom points, negative points, and decimals.
- Implement NRR calculations, points tables, tournament statistics, tournament MVP, qualification scenarios, and knockout progression.
- Add tournament sharing, points-table graphics, tournament links, CSV statistics export, and tournament report work as prioritized.
- Design/prototype:

  `Create Tournament -> Add Teams -> Schedule -> Score Match -> Update Points/NRR -> Qualification Scenario`

### Test gate

- Standings, NRR, qualification, group progression, and correction recalculation are independently verified.
- Tournament UAT includes a real or simulated multi-match competition.

### Exit criteria

- A tournament organiser can run a group and knockout competition without manual recalculation outside the product.

## Phase 7 - Club, Organisation, and Advanced Product Features

**Objective:** add multi-team organisation workflows and differentiators after the core platform is proven.

### Scope

- Implement club profiles, multiple administrators, seasons, quarterly statistics, overall club statistics, club MVP, leaderboards, Hall of Fame, and organisation links.
- Add advanced player/team features: role-wise squad views, jersey/playing role/style, awards, milestones, social profiles, and rich comparisons.
- Add scheduled-match/team-squad/player-statistics sharing assets.
- Prioritize differentiated features based on pilot evidence: voice commentary, advanced live viewer effects, fan engagement, automated insights, and news/social integrations.
- Introduce premium viewer animations using native Flutter motion, Rive, or Lottie only where they communicate state and do not affect scorer performance.

### Exit criteria

- Organisation permissions, data boundaries, and audit history are tested across multiple admins and teams.
- Advanced features have measurable user value and do not compromise core scoring reliability.

## Phase 8 - Production Hardening and Scale Readiness

**Objective:** prove that the app is safe, accessible, observable, and operationally ready for public release.

### Scope

- Security: RBAC, IDOR prevention, rate limiting, validation, token security, sensitive-data protection, injection/XSS/CSRF assessment, upload controls, and audit review.
- Reliability: crash recovery, background sync, server restart, worker failure, database failover plan, backup restore test, and rollback rehearsal.
- Performance: scorer responsiveness, slow networks, low-end devices, WebSocket churn, high-volume tournament days, and staged viewer-load tests up to the approved target.
- Compatibility and accessibility: Android/iOS/tablets, screen sizes, OS versions, text scaling, contrast, touch targets, screen readers, keyboard flow where applicable, and non-colour status cues.
- Operational readiness: dashboards, alerts, runbooks, incident/support process, app-store checklists, privacy/security documentation, known limitations, and release communications.
- Reassess infrastructure use. Add Redis, dedicated APIs, workers, or managed containers only when measured usage establishes the need.

### Release gate

- Critical scoring defects = 0; data-loss and duplicate-event defects = 0.
- Score, NRR, and revised-target calculations have independent validation.
- Offline sync and crash recovery pass on supported devices.
- Security, performance, accessibility, UAT, backups, rollback, monitoring, and support readiness are signed off.

## Backlog Priority Map

| Priority | Scope |
| --- | --- |
| P0 | Match/teams/players, toss, ball scoring, extras, wickets, strike, scorecard, result, corrections, offline persistence, sync, live score, core statistics |
| P1 | Tournaments, points/NRR, player/team profiles, wagon wheel, comparisons, PDF, sharing, MVP, squads, DLS/revised targets |
| P2 | Qualification simulator, advanced analytics, club management, Hall of Fame, seasons, voice commentary, rich live viewer, automated insights |
| P3 | News, social integrations, advanced custom formats, additional graphics, fan engagement |

## Core Quality Metrics

- Scoring engine unit coverage: >= 90%; critical calculation coverage: >= 95%.
- Backend coverage: >= 80%; UI component coverage: >= 70%.
- Zero duplicate scoring events and zero unresolved data-loss defects for release.
- Scorecard, partnership, player/team stats, NRR, and tournament table recalculation after every correction.
- Pilot and release UAT include professional/club scorers, captains, players, organisers, administrators, and viewers.

## Decisions Needed Before Phase 1 Completion

1. Confirm Flutter + Drift + Supabase as the initial implementation stack.
2. Select supported cricket formats for MVP, including whether DLS and Super Over are in the first release.
3. Set the authority model for simultaneous scorers and score corrections.
4. Define initial target markets, supported devices, privacy requirements, and expected live-viewer scale.
5. Nominate cricket-rules reviewers and pilot scorers for acceptance testing.
