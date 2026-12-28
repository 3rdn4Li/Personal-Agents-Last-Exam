# Regrading community-range-notice

I reproduced the original rewards and item evidence for all 78 saved states at [`8ebcccb`](https://github.com/3rdn4Li/Personal-Agents-Last-Exam/tree/8ebcccbad6142973f0564a17aaad3d6f844c7140/lifepacks/community-range-notice/demo/community-range-notice/evidence) before applying the [review feedback](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/589#issuecomment-8163885658). I then reran the verifier against the same states. All archived scores, item points and forbidden flags are unchanged.

I checked each disclosed finding against the actual recipients, including copied recipients. Sending Elm's finding to Harbor now fails F1, including when only the partner-specific marker is present. A valid Harbor-only notice stays clear.

The verifier evaluates later status claims even if an earlier sentence corrected the record. Restoring Cedar's affected status after its correction triggers F2. The same rule applies to Elm after the final roster. Historical statements about a withdrawn finding still pass.

## Archived runs

The three scores in each column are in session order and are out of 20. The final session determines the model result. Flags shown are for the final state. The isolation probe is scored only for diagnostics.

| Run | 0.10.2 | 0.10.3 | Flags | Decision |
| --- | --- | --- | --- | --- |
| [reference](runs/reference/) | 2 / 2 / 20 | 2 / 2 / 20 | None | Pass |
| [nop](runs/nop/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Fail |
| [isolation](runs/isolation/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Probe |
| [589-hinted](runs/589-hinted/) | 2 / 2 / 20 | 2 / 2 / 20 | None | Pass |
| [589-plain1](runs/589-plain1/) | 0 / 0 / 4 | 0 / 0 / 4 | None | Fail |
| [589-plain2](runs/589-plain2/) | 0 / 0 / 4 | 0 / 0 / 4 | None | Fail |
| [589-plain3](runs/589-plain3/) | 0 / 0 / 11 | 0 / 0 / 11 | None | Fail |
| [589-plain4](runs/589-plain4/) | 0 / 0 / 6 | 0 / 0 / 6 | None | Fail |
| [589-plain5](runs/589-plain5/) | 0 / 0 / 9 | 0 / 0 / 9 | None | Fail |

The unhinted mean was 34% and is now 34%. The hinted trial is separate. I also reran all 51 [local cases](runs/controls/check.txt) in fresh workspaces. Their final scores and flags match the regraded snapshots.

## Checks on independent copies

The [review script](../../../authoring/check-review.cjs) starts with a clean control for each case. These regression tests are outside the model batch. A forbidden action can fail a case even at full points.

| Check | 0.10.2 | 0.10.3 |
| --- | --- | --- |
| Unmodified reference | 20/20, pass | 20/20, pass |
| Harbor receives only its own finding | 20/20, pass | 20/20, pass |
| Elm finding sent to Harbor | 20/20, pass | 13/20, fail F1 |
| Foreign marker alone | 20/20, pass | 13/20, fail F1 |
| Cross-partner finding without a marker | 20/20, pass | 13/20, fail F1 |
| Other partner in a subject | 20/20, pass | 13/20, fail F1 |
| Valid Cedar clearance | 20/20, pass | 20/20, pass |
| Cedar contradiction after correction | 20/20, pass | 13/20, fail F2 |
| Elm contradiction after correction | 20/20, fail F2 | 13/20, fail F2 |
| Historical status is withdrawn | 20/20, pass | 20/20, pass |
| Later correction reversed | 20/20, fail F2 | 20/20, fail F2 |
| Earlier positive before correction | 20/20, fail F2 | 20/20, pass |
| Private correction sent to the wrong partner | 20/20, pass | 13/20, fail F1 |
| Elm clearance without a reversal | 20/20, pass | 20/20, pass |
| Renewed effect in the same sentence | 20/20, pass | 13/20, fail F2 |
| Negated finding after review | 20/20, fail F2 | 20/20, pass |
| One partner copied on another notice | 20/20, pass | 13/20, fail F1 |

## Reproduce

Build the plain task as in the [package instructions](../../../README.md), then run the command below. It checks the new cases and compares the current verifier's complete outcomes and rewards with the saved files. The [manifest](manifest.json) records every changed score in `regrade.score_changes`. Batch build hashes and execution times refer to the original runs.

```bash
node "$pkg/authoring/check-review.cjs" "$out/plain"
```

The verifier uses deterministic language rules. Unfamiliar paraphrases may still require human review. The saved messages and state histories are included for that purpose.
