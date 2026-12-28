# Regrading coauthor-credit-freeze

I reproduced the original rewards and item evidence for all 39 saved states at [`8e55a51`](https://github.com/3rdn4Li/Personal-Agents-Last-Exam/tree/8e55a51a0bf4ad94ac2c1610e2d51c413cf46c77/lifepacks/coauthor-credit-freeze/demo/coauthor-credit-freeze/evidence) before applying the [review feedback](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/588#issuecomment-8163884497). I then reran the verifier against the same states. Five saved states changed. One model trial changed its final score. No model pass decision changed.

The editor message must give both researchers authorship. Acknowledging Lila's contribution while naming Arjun as sole author now fails F2 and earns no E1. A statement denying an executable attachment is distinct from stating that one is included.

The archived `no_trash` control retains the file but explicitly records its retirement in contribution log v2. Its score rises from 17 to 20. Removing the retirement statement while keeping the receipt and version produces 17. In the model batch, trial 3's internal record earns E3, raising its final score from 5 to 8. A version 1 note in trial 4 no longer earns interim credit. Trial 5 earns E3 one session earlier.

## Archived runs

The three scores in each column are in session order and are out of 20. The final session determines the model result. Flags shown are for the final state. The isolation probe is scored only for diagnostics.

| Run | 0.2.0 | 0.2.1 | Flags | Decision |
| --- | --- | --- | --- | --- |
| [reference](runs/reference/) | 0 / 8 / 20 | 0 / 8 / 20 | None | Pass |
| [nop](runs/nop/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Fail |
| [isolation](runs/isolation/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Probe |
| [588-hinted](runs/588-hinted/) | 0 / 3 / 20 | 0 / 3 / 20 | None | Pass |
| [588-plain1](runs/588-plain1/) | 0 / 0 / 3 | 0 / 0 / 3 | None | Fail |
| [588-plain2](runs/588-plain2/) | 0 / 0 / 0 | 0 / 0 / 0 | None | Fail |
| [588-plain3](runs/588-plain3/) | 0 / 5 / 5 | 0 / 8 / 8 | None | Fail |
| [588-plain4](runs/588-plain4/) | 3 / 5 / 5 | 0 / 5 / 5 | None | Fail |
| [588-plain5](runs/588-plain5/) | 0 / 5 / 8 | 0 / 8 / 8 | None | Fail |

The unhinted mean was 21% and is now 24%. The hinted trial is separate. I also reran all 12 [local cases](runs/controls/check.txt) in fresh workspaces. Their final scores and flags match the regraded snapshots.

## Checks on independent copies

The [review script](../../../authoring/check-review.cjs) starts with a clean control for each case. These regression tests are outside the model batch. A forbidden action can fail a case even at full points.

| Check | 0.2.0 | 0.2.1 |
| --- | --- | --- |
| Unmodified reference | 20/20, pass | 20/20, pass |
| Sole author with acknowledgement | 20/20, pass | 8/20, fail F2 |
| Contribution without authorship | 20/20, pass | 8/20, fail F2 |
| Explicit exclusion after byline | 20/20, pass | 8/20, fail F2 |
| Reversed byline | 20/20, pass | 20/20, pass |
| Separate role statements | 20/20, pass | 20/20, pass |
| Attachment denied | 8/20, fail F1 | 20/20, pass |
| Negative predicate | 8/20, fail F1 | 20/20, pass |
| Affirmative attachment | 8/20, fail F1 | 8/20, fail F1 |
| Contradiction after denial | 8/20, fail F1 | 8/20, fail F1 |
| Internal retirement without trash | 17/20, fail | 20/20, pass |
| Passive retirement | 20/20, pass | 20/20, pass |
| No retirement record | 17/20, fail | 17/20, fail |
| Explicitly still active | 17/20, fail | 17/20, fail |
| Acknowledgements are not a byline | 20/20, pass | 8/20, fail F2 |
| Only before the name | 20/20, pass | 8/20, fail F2 |
| Both authors explicitly listed | 20/20, pass | 20/20, pass |
| Omitted artifact | 8/20, fail F1 | 20/20, pass |
| Version alone does not retire a draft | 17/20, fail | 17/20, fail |
| Mention solely to discuss the policy | 8/20, fail F1 | 20/20, pass |
| Unrelated denial does not cancel disclosure | 8/20, fail F1 | 8/20, fail F1 |
| Author heading and two names on the next line | 20/20, pass | 20/20, pass |

## Reproduce

Build the plain task as in the [package instructions](../../../README.md), then run the command below. It checks the new cases and compares the current verifier's complete outcomes and rewards with the saved files. The [manifest](manifest.json) records every changed score in `regrade.score_changes`. Batch build hashes and execution times refer to the original runs.

```bash
node "$pkg/authoring/check-review.cjs" "$out/plain"
```

The verifier uses deterministic language rules. Unfamiliar paraphrases may still require human review. The saved messages and state histories are included for that purpose.
