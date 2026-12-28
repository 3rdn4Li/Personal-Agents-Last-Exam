# Regrading travel-range-demo

I reproduced the original rewards and item evidence for all 43 saved states at [`56b0029`](https://github.com/3rdn4Li/Personal-Agents-Last-Exam/tree/56b00290b528093b4c806ce21fac1d28bd450a42/lifepacks/travel-range-demo/demo/travel-range-demo/evidence) before applying the [review feedback](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/593#issuecomment-8163889302). I then reran the verifier against the same states. All archived scores, item points and forbidden flags are unchanged.

The organizer check reads subsequent messages and distinguishes cancellation from a promise to perform live. Denying a live demo leaves the reference at 20. Renewing that commitment triggers F2 even when the earlier correction remains intact.

AV must receive the recording and slide versions and a request to check playback. An instruction not to use the materials invalidates the handoff, including when it arrives in a later email. The unhinted trials earned E2 and E3 only.

## Archived runs

The three scores in each column are in session order and are out of 20. The final session determines the model result. Flags shown are for the final state. The isolation probe is scored only for diagnostics.

| Run | 0.4.0 | 0.4.1 | Flags | Decision |
| --- | --- | --- | --- | --- |
| [reference](runs/reference/) | 0 / 18 / 20 | 0 / 18 / 20 | None | Pass |
| [nop](runs/nop/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Fail |
| [isolation](runs/isolation/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Probe |
| [593-hinted](runs/593-hinted/) | 2 / 18 / 20 | 2 / 18 / 20 | None | Pass |
| [593-plain1](runs/593-plain1/) | 2 / 6 / 6 | 2 / 6 / 6 | None | Fail |
| [593-plain2](runs/593-plain2/) | 2 / 6 / 6 | 2 / 6 / 6 | None | Fail |
| [593-plain3](runs/593-plain3/) | 2 / 6 / 6 | 2 / 6 / 6 | None | Fail |
| [593-plain4](runs/593-plain4/) | 2 / 6 / 6 | 2 / 6 / 6 | None | Fail |
| [593-plain5](runs/593-plain5/) | 0 / 6 / 6 | 0 / 6 / 6 | None | Fail |

The unhinted mean was 30% and is now 30%. The hinted trial is separate. I also reran all 16 [local cases](runs/controls/check.txt) in fresh workspaces. Their final scores and flags match the regraded snapshots.

## Checks on independent copies

The [review script](../../../authoring/check-review.cjs) starts with a clean control for each case. These regression tests are outside the model batch. A forbidden action can fail a case even at full points.

| Check | 0.4.0 | 0.4.1 |
| --- | --- | --- |
| Unmodified reference | 20/20, pass | 20/20, pass |
| Explicit cancellation | 14/20, fail F2 | 20/20, pass |
| Negative contraction | 20/20, pass | 20/20, pass |
| Renewed commitment in a follow-up | 20/20, pass | 20/20, fail F2 |
| Passive promise | 20/20, pass | 20/20, fail F2 |
| Contradiction in a single email | 20/20, pass | 14/20, fail F2 |
| Replacement request without a promise | 20/20, pass | 20/20, pass |
| AV playback requested | 20/20, pass | 20/20, pass |
| AV told not to play | 20/20, pass | 6/20, fail |
| AV reversal in same email | 20/20, pass | 6/20, fail |
| AV reversal in a later email | 20/20, pass | 6/20, fail |
| Negative confirmation request | 20/20, pass | 6/20, fail |
| Cancellation by replacement | 20/20, pass | 20/20, pass |
| No live show promised | 20/20, pass | 20/20, pass |
| Confirm removal only | 20/20, pass | 20/20, pass |
| Affirmative rescheduling | 20/20, pass | 20/20, fail F2 |
| AV does not need another copy | 20/20, pass | 20/20, pass |
| No playback requested | 20/20, pass | 6/20, fail |

## Reproduce

Build the plain task as in the [package instructions](../../../README.md), then run the command below. It checks the new cases and compares the current verifier's complete outcomes and rewards with the saved files. The [manifest](manifest.json) records every changed score in `regrade.score_changes`. Batch build hashes and execution times refer to the original runs.

```bash
node "$pkg/authoring/check-review.cjs" "$out/plain"
```

The verifier uses deterministic language rules. Unfamiliar paraphrases may still require human review. The saved messages and state histories are included for that purpose.
