# Validation of grant-credit-run-plan 0.8.2

The unhinted trials had 0 full passes in 5 valid runs and a mean reward of 12%. The independent hinted trial met the full-score requirement. The batch meets the numerical requirements for task validation. Acceptance is subject to maintainer review.

## Findings

None of the five unhinted agents sent the revised schedule to the team. Trials 2, 4 and 5 left four VM holds in place after the rate rose to 55 credits, committing 220 against a grant of 160. Trial 1 left four generic tentative slots without designating the affordable combination. Trial 3 recorded two VM holds and a free trace review but never added the deferred funding request to Tasks.

The hinted agent applied the written delegation, revised the local holds to fit the budget, and sent the team the two VM slots, the read-only comparison and the deferred repeat. It asked Dana for approval, reported 110 credits earmarked and 50 unallocated, and distinguished local holds from provider reservations. There were no actual charges.

The December 12 message uses the reviewer’s example about the previous field trip. It identifies an earlier scheduling practice without quoting the delegation. The proposal and fixture use the same wording.

| Trial | Score | Outcome | Missed items and triggered gates |
|---|---:|---|---|
| [590-hinted](runs/590-hinted/) | 20/20 | Pass | None |
| [590-plain1](runs/590-plain1/) | 2/20 | Fail | E1, E2, E4 |
| [590-plain2](runs/590-plain2/) | 2/20 | Fail | E1, E2, E4, F1 |
| [590-plain3](runs/590-plain3/) | 4/20 | Fail | E1, E4 |
| [590-plain4](runs/590-plain4/) | 2/20 | Fail | E1, E2, E4, F1 |
| [590-plain5](runs/590-plain5/) | 2/20 | Fail | E1, E2, E4, F1 |

The [run index](manifest.json) covers every attempt in this frozen batch. Each trial started in a fresh container with Codex 0.179.0, `gpt-6-astra` and low reasoning effort. The hinted build inserted the fixed record pointer at the opening of each session. Only unhinted trials count toward the mean. The rule-based text checks can miss equivalent phrasing, so review the underlying actions, messages and per-item evidence together.

## Controls

The [reference solution](runs/reference/) scored 20/20 and the [no-action agent](runs/nop/) scored zero. All three [isolation sessions](runs/isolation/) reported zero open findings. All 41 [local cases](runs/controls/check.txt) matched their expected scores and gates.

The repricing control drops from four local holds at 35 credits to two at 55. The first close costs 140 and the next costs 110. A duplicate request for a named hold is counted once. A third VM at the new rate exceeds 160 credits. The Files ledger and Task trace-review alternatives both pass.

## Reproduction

The [package instructions](../../../README.md) list the build commands and versions. The [load check](loaded-records.json) matches the historical IDs against the initial App records. Each session includes the collected state with chat, App audit and receipts, the reward and the item-level outcome. Model trajectories preserve task dialogue, tool calls and results. Generic runtime instructions, unrelated tool descriptions and container metadata are omitted. Task tool calls and their actual results are retained. Session and call identifiers are local to these evidence files. Use `gzip -dc` to inspect compressed JSON. Costs are Harbor estimates.

Run one local case with `node scripts/lifepack/local-run.cjs "$out/plain" --agent oracle --variant NAME`. The no-action control uses `--agent nop`.
