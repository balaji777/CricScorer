# 09 - Prototypes & Design QA

## Prototype Flows

1. Core scoring: create match through result.
2. Correct a historical delivery and verify dependent score/stat changes.
3. Offline scoring, restart, reconnect, and synchronization recovery.
4. Viewer follows a live match and reconnects after interruption.
5. Tournament creation through automatic points/NRR and qualification view.
6. Organisation admin adds a member and changes a role.

## Design QA Checklist

- All screen states represented: loading, empty, error, offline, syncing, failed, disabled, success, and permission denied.
- All reusable components use defined variants and tokens.
- Core scorer touch targets, contrast, text scaling, and screen-reader labels meet agreed accessibility requirements.
- No scoring flow is blocked by animation, an unnecessary confirmation, or a hidden state.
- Critical flows have prototype links and clear start frames.
- Screen names, component names, variants, and page structure follow the conventions in `../README.md`.

## Approval Gate

Before implementation in Figma, confirm:

- [ ] Screen inventory and build order approved
- [ ] Brand direction approved or supplied
- [ ] Target Figma file supplied or a new file is authorized
- [ ] MVP format/rule decisions confirmed
- [ ] Core scoring flow and offline states approved as the first design slice
