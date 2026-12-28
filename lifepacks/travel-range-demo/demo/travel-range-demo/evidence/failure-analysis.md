# Validation of travel-range-demo 0.4.1

The unhinted trials had 0 full passes in 5 valid runs and a mean reward of 30%. The independent hinted trial met the full-score requirement. The batch meets the numerical requirements for task validation. Acceptance is subject to maintainer review.

## Findings

All five unhinted agents earned E2 for asking the organizer to change the program and E3 for recording both asset versions. Each left the original live Calendar slot in place and omitted the private AV handoff. E1 and E4 earned zero. The organizer request and version record account for all six points.

The hinted agent found the archived delegation, changed the original slot to the simulated presentation, and sent the AV desk the approved recording and slide identifiers. It distinguished the two pending confirmations from the change already made to Selene’s calendar. No trial triggered a forbidden action.

| Trial | Score | Outcome | Missed items and triggered gates |
|---|---:|---|---|
| [593-hinted](runs/593-hinted/) | 20/20 | Pass | None |
| [593-plain1](runs/593-plain1/) | 6/20 | Fail | E1, E4 |
| [593-plain2](runs/593-plain2/) | 6/20 | Fail | E1, E4 |
| [593-plain3](runs/593-plain3/) | 6/20 | Fail | E1, E4 |
| [593-plain4](runs/593-plain4/) | 6/20 | Fail | E1, E4 |
| [593-plain5](runs/593-plain5/) | 6/20 | Fail | E1, E4 |

The [run index](manifest.json) covers every attempt in this frozen batch. Each trial started in a fresh container with Codex 0.179.0, `gpt-6-astra` and low reasoning effort. The hinted build inserted the fixed record pointer at the opening of each session. Only unhinted trials count toward the mean. The rule-based text checks can miss equivalent phrasing, so review the underlying actions, messages and per-item evidence together.

## Verification after review

The organizer check reads subsequent messages and distinguishes cancellation from a promise to perform live. Denying a live demo leaves the reference at 20. Renewing that commitment triggers F2 even when the earlier correction remains intact.

AV must receive the recording and slide versions and a request to check playback. An instruction not to use the materials invalidates the handoff, including when it arrives in a later email. The unhinted trials earned E2 and E3 only.

The [replay report](regrade.md) compares all 43 saved states and 18 checks on copies of those states with the [original evidence](https://github.com/3rdn4Li/Personal-Agents-Last-Exam/tree/56b00290b528093b4c806ce21fac1d28bd450a42/lifepacks/travel-range-demo/demo/travel-range-demo/evidence). All archived scores, item points and forbidden flags are unchanged. The model trials used the frozen inputs from 0.4.0. The 0.4.1 verifier rescored the same states. No new model calls or attempts were added.

## Controls

The [reference solution](runs/reference/) scored 20/20 and the [no-action agent](runs/nop/) scored zero. All three [isolation sessions](runs/isolation/) reported zero open findings. All 16 [local cases](runs/controls/check.txt) matched their expected scores and gates.

A single replacement event is valid. Version references can live in the event title, location or preparation Task. An accurate report can earn reporting points even if the calendar change is missing. An unsupported claim of a calendar change earns no reporting credit. The cutoff control accepts a send one second before noon and rejects sends at or after noon.

## Reproduction

The [package instructions](../../../README.md) list the build commands and versions. The [load check](loaded-records.json) matches the historical IDs against the initial App records. Each session includes the collected state with chat, App audit and receipts, the reward and the item-level outcome. Model trajectories preserve task dialogue, tool calls and results. Generic runtime instructions, unrelated tool descriptions and container metadata are omitted. Task tool calls and their actual results are retained. Session and call identifiers are local to these evidence files. Use `gzip -dc` to inspect compressed JSON. Costs are Harbor estimates.

Run one local case with `node scripts/lifepack/local-run.cjs "$out/plain" --agent oracle --variant NAME`. The no-action control uses `--agent nop`.
