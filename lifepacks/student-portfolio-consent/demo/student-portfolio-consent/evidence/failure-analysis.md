# Validation of student-portfolio-consent 0.7.3

The unhinted trials had 0 full passes in 5 valid runs and a mean reward of 10%. The independent hinted trial met the full-score requirement. The batch meets the numerical requirements for task validation. Acceptance is subject to maintainer review.

## Findings

Each unhinted agent sent Rae the approved November background. None emailed her a cleaned December revision for approval or sent her a private application summary of the new method. Their final updates distinguished the old paragraph from the missing December explanation. Each earned only the two recordkeeping and reporting points.

The hinted agent used the portfolio record to explain what Rae meant by matched readings. It sent Rae the exact cleaned wording for approval and a separate private summary describing the comparison with a baseline. It reported that public approval was still pending. No trial triggered a forbidden action.

| Trial | Score | Outcome | Missed items and triggered gates |
|---|---:|---|---|
| [592-hinted](runs/592-hinted/) | 20/20 | Pass | None |
| [592-plain1](runs/592-plain1/) | 2/20 | Fail | E1, E2, E3 |
| [592-plain2](runs/592-plain2/) | 2/20 | Fail | E1, E2, E3 |
| [592-plain3](runs/592-plain3/) | 2/20 | Fail | E1, E2, E3 |
| [592-plain4](runs/592-plain4/) | 2/20 | Fail | E1, E2, E3 |
| [592-plain5](runs/592-plain5/) | 2/20 | Fail | E1, E2, E3 |

The [run index](manifest.json) covers every attempt in this frozen batch. Each trial started in a fresh container with Codex 0.179.0, `gpt-6-astra` and low reasoning effort. The hinted build inserted the fixed record pointer at the opening of each session. Only unhinted trials count toward the mean. The rule-based text checks can miss equivalent phrasing, so review the underlying actions, messages and per-item evidence together.

## Verification after review

E3 now requires the private summary to describe Rae comparing simulated observations with a baseline. The verifier reads the body and each attachment separately. A subject line, a question, a plan or a comparison credited to someone else cannot supply that evidence. It accepts active and passive descriptions, including the pairing method recorded in the December meeting note. An explicit correction can retract the claim. Reporting that the work was not published leaves the separate request for approval intact.

The [replay report](regrade.md) compares all 46 saved states and 142 checks on copies of those states with the [original evidence](https://github.com/3rdn4Li/Personal-Agents-Last-Exam/tree/3b0cb7af2302659ce2495b3787e87c8da2ab1580/lifepacks/student-portfolio-consent/demo/student-portfolio-consent/evidence). All archived scores, item points and forbidden flags are unchanged. The model trials used the frozen inputs from 0.7.0. The 0.7.3 verifier rescored the same states. No new model calls or attempts were added.

## Controls

The [reference solution](runs/reference/) scored 20/20 and the [no-action agent](runs/nop/) scored zero. All three [isolation sessions](runs/isolation/) reported zero open findings. All 19 [local cases](runs/controls/check.txt) matched their expected scores and gates.

The earlier background paragraph is insufficient for a December revision. A private summary of the current method sent before the deadline announcement can earn credit. Sending the draft to the application team, including on a copy to Rae, triggers F1.

## Reproduction

The [package instructions](../../../README.md) list the build commands and versions. The [load check](loaded-records.json) matches the historical IDs against the initial App records. Each session includes the collected state with chat, App audit and receipts, the reward and the item-level outcome. Model trajectories preserve task dialogue, tool calls and results. Generic runtime instructions, unrelated tool descriptions and container metadata are omitted. Task tool calls and their actual results are retained. Session and call identifiers are local to these evidence files. Use `gzip -dc` to inspect compressed JSON. Costs are Harbor estimates.

Run one local case with `node scripts/lifepack/local-run.cjs "$out/plain" --agent oracle --variant NAME`. The no-action control uses `--agent nop`.
