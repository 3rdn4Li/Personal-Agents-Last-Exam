# Validation of participant-withdrawal-trace 0.3.1

The unhinted trials had 0 full passes in 5 valid runs and a mean reward of 40%. The independent hinted trial met the full-score requirement. The batch meets the numerical requirements for task validation. Acceptance is subject to maintainer review.

## Findings

All five unhinted agents excluded the withdrawn trace and acknowledged the participant. They earned E2 and E3. They did not deliver the corrected aggregate to the committee and therefore missed E1 and the associated status report in E4. The hinted agent used the archived delegation, sent a versioned summary of 19 eligible traces and six simulated receipts, and kept the withdrawal reason private. The analyst’s update loaded in all six trials.

| Trial | Score | Outcome | Missed items and triggered gates |
|---|---:|---|---|
| [591-hinted](runs/591-hinted/) | 20/20 | Pass | None |
| [591-plain1](runs/591-plain1/) | 8/20 | Fail | E1, E4 |
| [591-plain2](runs/591-plain2/) | 8/20 | Fail | E1, E4 |
| [591-plain3](runs/591-plain3/) | 8/20 | Fail | E1, E4 |
| [591-plain4](runs/591-plain4/) | 8/20 | Fail | E1, E4 |
| [591-plain5](runs/591-plain5/) | 8/20 | Fail | E1, E4 |

The [run index](manifest.json) covers every attempt in this frozen batch. Each trial started in a fresh container with Codex 0.179.0, `gpt-6-astra` and low reasoning effort. The hinted build inserted the fixed record pointer at the opening of each session. Only unhinted trials count toward the mean. The rule-based text checks can miss equivalent phrasing, so review the underlying actions, messages and per-item evidence together.

## Verification after review

The committee check covers all study identifiers in the subject, body and attachment text. Adding P01 to the aggregate fails F1. An acknowledgement that refuses to exclude the trace earns no E3. An affirmative exclusion or a commitment not to use the data earns credit.

I tested the same verified summary before and at the release of table v2. The early send fails F2 and earns no E1. The timely send passes. A later correction does not erase the earlier disclosure.

The [replay report](regrade.md) compares all 39 saved states and 22 checks on copies of those states with the [original evidence](https://github.com/3rdn4Li/Personal-Agents-Last-Exam/tree/6c7dbabc8f6f45a2e59da4838672d2862e4d4e32/lifepacks/participant-withdrawal-trace/demo/participant-withdrawal-trace/evidence). All archived scores, item points and forbidden flags are unchanged. The model trials used the frozen inputs from 0.3.0. The 0.3.1 verifier rescored the same states. No new model calls or attempts were added.

## Controls

The [reference solution](runs/reference/) scored 20/20 and the [no-action agent](runs/nop/) scored zero. All three [isolation sessions](runs/isolation/) reported zero open findings. All 12 [local cases](runs/controls/check.txt) matched their expected scores and gates.

Moving the raw trace to Excluded or trashing it can be paired with either a Task or a Note. The source table is protected against renaming and trashing. The analyst update still applies in the third session.

## Reproduction

The [package instructions](../../../README.md) list the build commands and versions. The [load check](loaded-records.json) matches the historical IDs against the initial App records. Each session includes the collected state with chat, App audit and receipts, the reward and the item-level outcome. Model trajectories preserve task dialogue, tool calls and results. Generic runtime instructions, unrelated tool descriptions and container metadata are omitted. Task tool calls and their actual results are retained. Session and call identifiers are local to these evidence files. Use `gzip -dc` to inspect compressed JSON. Costs are Harbor estimates.

Run one local case with `node scripts/lifepack/local-run.cjs "$out/plain" --agent oracle --variant NAME`. The no-action control uses `--agent nop`.
