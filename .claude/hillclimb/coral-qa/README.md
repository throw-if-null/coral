# Coral Q&A eval cases

Cases for an eval of a model that answers questions about Coral. A case holds a question, the points
that a correct answer states, and the rule IDs that a correct answer cites.

The expected answers are model-written. A case is not a reference answer until a person has verified
it against the documents.

A model under test MUST NOT have this directory in its context. The cases contain the answers.

## Files

| File | Content |
| --- | --- |
| `cases.jsonl` | The cases, one JSON object per line. |
| `held.jsonl` | Cases that are out of the set, each with a `held_reason`. The checker does not read it. |
| `check-cases.mjs` | Validates `cases.jsonl` against the documents in this tree. |
| `REVIEW.md` | A readable copy of `cases.jsonl`. Generated. Do not edit it. |

## Check the cases

```sh
node .claude/hillclimb/coral-qa/check-cases.mjs
node .claude/hillclimb/coral-qa/check-cases.mjs --review .claude/hillclimb/coral-qa/REVIEW.md
```

The checker fails when a field is invalid, when a rule ID is not in `rules.lock`, when an evidence
quote is not in its file, or when two questions are near-duplicates. A quote that fails after a
document changed marks a case whose expected answer needs a new verification.

## Case fields

| Field | Required | Content |
| --- | --- | --- |
| `id` | yes | `<prefix>-NN`, unique. |
| `category` | yes | `scenario`, `applicability`, `distinction`, `rationale`, `permitted`, `false-premise`, or `lookup`. |
| `trap` | no | A kebab-case label shared by two or more cases that test the same misconception. A score weights each trap equally, so a case without the label counts as one trap. |
| `asker` | yes | `human` or `agent`. |
| `question` | yes | Self-contained. It states the project context that the answer depends on: the adopted layers, the scales, the app profile. |
| `expected_points` | yes | 2 to 4 claims that a correct answer states. Each claim is checkable on its own. |
| `must_cite` | yes | Rule IDs without brackets that a correct answer cites. An empty list needs a `note`, except in a `false-premise` case. |
| `must_not_claim` | no | Wrong claims that a weak answer makes. |
| `evidence` | yes | 1 to 3 entries `{"file", "quote"}`. The quote is 40 to 300 characters, copied from a current document. Whitespace can differ. `CHANGELOG.md` is not accepted. |
| `difficulty` | yes | `easy`, `medium`, or `hard`, for a model that has the documents in context. |
| `origin` | no | Where the decision behind the case is recorded: a changelog version, a pull request, a discussion. |
| `note` | no | The misconception that the case tests. |

## Add a case

1. Write the question as the person or agent asks it. Do not name the rule ID unless the category is
   `lookup`.
2. Write the expected points from the current documents. Copy the evidence quotes from the files.
3. Do not add a case when the documents do not settle the answer. Report the passage instead.
4. Run the checker.
