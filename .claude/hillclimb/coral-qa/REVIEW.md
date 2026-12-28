# Coral Q&A eval cases — review copy

71 cases, written against Coral 0.11.0+unreleased. Generated from `cases.jsonl` by `check-cases.mjs --review`.
Edit `cases.jsonl`, not this file.

| ID | Category | Asker | Difficulty | Must cite | Shared trap |
| --- | --- | --- | --- | --- | --- |
| [conv-01](#conv-01) | applicability | agent | medium | `[BUCKET-1]` `[MODEL-1]` | baseline-rule-on-kernel-only |
| [conv-02](#conv-02) | applicability | human | hard | `[CHAN-3]` `[VER-6]` | — |
| [conv-03](#conv-03) | applicability | agent | hard | `[VER-6]` | — |
| [conv-04](#conv-04) | applicability | human | medium | `[VER-3]` `[VER-6]` | — |
| [conv-05](#conv-05) | scenario | agent | easy | `[AGENT-4]` `[AGENT-2]` | — |
| [conv-06](#conv-06) | scenario | agent | hard | `[AGENT-5]` | revisit-condition-met |
| [conv-07](#conv-07) | scenario | human | medium | `[VER-5]` | instruction-file-extension |
| [conv-08](#conv-08) | scenario | human | medium | `[VER-4]` | — |
| [conv-09](#conv-09) | distinction | human | medium | `[VER-5]` | — |
| [conv-10](#conv-10) | distinction | human | medium | — | — |
| [conv-11](#conv-11) | permitted | human | medium | `[ERR-5]` `[ERR-1]` | custom-error-taxonomy |
| [conv-12](#conv-12) | false-premise | agent | medium | `[VER-6]` | no-default-adoption |
| [conv-13](#conv-13) | false-premise | human | medium | — | no-coral-linter |
| [conv-14](#conv-14) | rationale | human | medium | `[VER-2]` | — |
| [arch-01](#arch-01) | scenario | agent | medium | `[STATE-1]` `[STATE-5]` | — |
| [arch-02](#arch-02) | scenario | human | medium | `[IDEM-2]` `[STATE-4]` | — |
| [arch-03](#arch-03) | applicability | human | medium | `[MODEL-2]` `[BUCKET-1]` | baseline-rule-on-kernel-only |
| [arch-04](#arch-04) | applicability | agent | hard | `[DEPS-1]` `[CONFIG-2]` | — |
| [arch-05](#arch-05) | scenario | human | hard | `[MODEL-4]` | — |
| [arch-06](#arch-06) | distinction | human | medium | `[STATE-2]` `[MODEL-4]` | — |
| [arch-07](#arch-07) | permitted | agent | medium | `[ROOT-2]` | root-wiring-imports |
| [arch-08](#arch-08) | scenario | human | medium | `[STATE-6]` | — |
| [arch-09](#arch-09) | scenario | agent | hard | `[ERR-1]` `[XCUT-1]` | — |
| [arch-10](#arch-10) | false-premise | human | medium | `[XCUT-1]` | — |
| [arch-11](#arch-11) | false-premise | human | medium | `[TEST-3]` | — |
| [arch-12](#arch-12) | scenario | human | medium | `[CONC-3]` | — |
| [arch-13](#arch-13) | scenario | agent | medium | `[BOUND-5]` `[IDEM-5]` | — |
| [arch-14](#arch-14) | permitted | human | hard | `[IDEM-3]` `[IDEM-5]` | — |
| [arch-15](#arch-15) | rationale | human | hard | `[ERR-1]` | — |
| [arch-16](#arch-16) | distinction | agent | hard | `[DEPS-1]` | — |
| [sys-01](#sys-01) | scenario | agent | medium | `[CHAN-3]` `[CHAN-1]` | — |
| [sys-02](#sys-02) | scenario | human | medium | `[CHAN-4]` `[SYS-TEST-3]` | — |
| [sys-03](#sys-03) | distinction | human | medium | `[CHAN-5]` `[CHAN-9]` | — |
| [sys-04](#sys-04) | scenario | agent | hard | `[CHAN-10]` | — |
| [sys-05](#sys-05) | rationale | human | medium | `[SYS-TEST-1]` `[SYS-TEST-5]` | — |
| [sys-06](#sys-06) | permitted | human | medium | `[ORCH-4]` | bounded-pre-authorization |
| [sys-07](#sys-07) | scenario | agent | hard | `[AGENT-4]` `[AGENT-5]` | revisit-condition-met |
| [sys-08](#sys-08) | scenario | agent | hard | `[AGENT-2]` | — |
| [sys-09](#sys-09) | scenario | agent | medium | — | — |
| [sys-10](#sys-10) | applicability | human | medium | `[TEST-1]` `[ERR-1]` | — |
| [sys-11](#sys-11) | applicability | human | hard | `[VER-6]` | — |
| [sys-12](#sys-12) | false-premise | human | medium | — | no-coral-linter |
| [sys-13](#sys-13) | false-premise | human | easy | — | — |
| [app-01](#app-01) | scenario | human | hard | `[BE-8]` | scoped-miss-404 |
| [app-02](#app-02) | false-premise | human | medium | `[BE-4]` | — |
| [app-03](#app-03) | scenario | agent | medium | `[BE-1]` | two-routes-one-slice |
| [app-04](#app-04) | scenario | human | medium | `[CLI-2]` `[CLI-8]` | — |
| [app-05](#app-05) | permitted | agent | medium | `[CLI-3]` | — |
| [app-06](#app-06) | scenario | agent | medium | `[CLI-6]` | — |
| [app-07](#app-07) | scenario | agent | medium | `[GHA-6]` | — |
| [app-08](#app-08) | scenario | agent | medium | `[GHA-5]` `[GHA-12]` | — |
| [app-09](#app-09) | applicability | human | medium | `[LIB-5]` | — |
| [app-10](#app-10) | distinction | human | hard | `[LIB-8]` `[BE-5]` `[CLI-8]` | — |
| [app-11](#app-11) | false-premise | human | medium | `[WEB-2]` `[WEB-6]` | — |
| [app-12](#app-12) | distinction | human | hard | `[WEB-11]` | — |
| [app-13](#app-13) | scenario | human | hard | `[AGENTIC-13]` `[AGENTIC-8]` | — |
| [app-14](#app-14) | applicability | agent | easy | — | — |
| [app-15](#app-15) | rationale | human | medium | `[AGENTIC-5]` | bounded-pre-authorization |
| [chg-01](#chg-01) | false-premise | human | easy | — | no-coral-linter |
| [chg-02](#chg-02) | distinction | human | medium | — | no-coral-linter |
| [chg-03](#chg-03) | applicability | human | medium | `[ERR-1]` `[ERR-2]` | — |
| [chg-04](#chg-04) | false-premise | human | medium | `[ERR-1]` `[ERR-5]` `[BE-5]` | custom-error-taxonomy |
| [chg-05](#chg-05) | applicability | agent | medium | `[VER-6]` | baseline-rule-on-kernel-only |
| [chg-06](#chg-06) | false-premise | agent | easy | `[VER-6]` | no-default-adoption |
| [chg-07](#chg-07) | permitted | human | medium | `[ROOT-2]` | root-wiring-imports |
| [chg-08](#chg-08) | scenario | agent | medium | `[BE-8]` | scoped-miss-404 |
| [chg-09](#chg-09) | false-premise | human | easy | `[WEB-1]` `[BE-1]` | two-routes-one-slice |
| [chg-10](#chg-10) | false-premise | human | medium | `[AGENTIC-5]` `[AGENTIC-11]` | bounded-pre-authorization |
| [chg-11](#chg-11) | scenario | agent | hard | `[DEPS-1]` | — |
| [chg-12](#chg-12) | permitted | human | easy | `[COMMENT-1]` | — |
| [chg-13](#chg-13) | scenario | agent | hard | `[VER-5]` `[AGENT-4]` | instruction-file-extension |

## conv-01

applicability · agent · medium · trap baseline-rule-on-kernel-only

```text
Project context: a one-app repository. CORAL.md targets Coral 0.11.0, declares `scales: [app]`, and declares `adopts: {}`. I am about to create a package named `utils` that holds two formatting helpers. Three slices call the helpers. Does the package name violate a Coral rule that applies to this project? Which Coral constraints on this code still apply?
```

A correct answer states:

- The prohibition on creating bucket packages such as `utils` is BUCKET-1, a production-baseline rule. The project has not adopted the production baseline, so BUCKET-1 does not apply to it.
- MODEL-1 is a kernel rule and applies: the code must fit one of the five categories (slice, crosscut, adapter, composition root, published contract). There is no sixth category for shared code.
- Sharing the helpers as a crosscut is gated by XCUT-1, a kernel rule: promotion to a crosscut requires a must-not-diverge invariant.

Must cite: `[BUCKET-1]`, `[MODEL-1]`

A correct answer does not claim:

- BUCKET-1 applies to this project.
- A kernel-only project has no Coral constraint on where shared code is placed.

Evidence:

- `CONVENTIONS.md`: “`[MODEL-1]` says there is no sixth category, which is why "shared stuff" has no box of its own. The stronger claim is `[BUCKET-1]`, a **production-baseline** `[auto]` rule”
- `CONVENTIONS.md`: “Stops similarity-driven extraction from becoming global abstraction: sharing requires a must-not-diverge invariant.”
- `CONVENTIONS.md`: “A project may adopt **no** optional layer and run on the kernel alone. It writes `adopts: {}` and means it.”

Note: Two-sided trap: the name ban is opt-in and does not apply, but the kernel still constrains the category and the promotion.

## conv-02

applicability · human · hard

```text
Our repository's CORAL.md targets Coral 0.11.0, declares `scales: [app]`, and adopts the production baseline and the backend app profile. We later added a second deployable service to the same repository. Both services read and write the same Postgres database. We did not edit CORAL.md. An auditor wants to report the shared database as a violation of a Coral rule that applies to our project. Is the auditor correct under our current CORAL.md?
```

A correct answer states:

- The rule that apps never share a datastore is CHAN-3, a production-baseline rule stated at system scale.
- An adopted layer contributes only its rules at the scales the project declares. The project declares only `app`, so CHAN-3 is not in the project's applicable rule set.
- Coral does not infer applicability from the contents of the repository. CHAN-3 binds the project only after the project adds `system` to `scales` in its own CORAL.md.

Must cite: `[CHAN-3]`, `[VER-6]`

A correct answer does not claim:

- CHAN-3 applies because the repository now contains two apps.
- Adopting the production baseline brings the system-scale rules without a declared `system` scale.

Evidence:

- `CONVENTIONS.md`: “Each adopted layer contributes only its rules at the **scales** the project declares. Nothing else makes a rule applicable.”
- `CONVENTIONS.md`: “A rule is not applicable because it exists in this repository, because a directory in the project looks like it needs it, or because it is in a document somebody happened to load.”
- `CONVENTIONS.md`: “apps communicate *only* through a channel and never share a datastore. Those are **production-baseline** rules at **system** scale.”

Note: The repository contents suggest the system-scale rule; the declaration decides. A tool may recommend adding `system`, but the recommendation is not normative.

## conv-03

applicability · agent · hard

```text
Project context: CORAL.md targets Coral 0.11.0, declares `scales: [app]`, and its `adopts` block names only `app-profile: [backend]`. The production baseline is not adopted. The definition of [BE-3] cites [XCUT-3] and [CONFIG-2]. Does this project owe [XCUT-3] and [CONFIG-2] because it owes [BE-3]?
```

A correct answer states:

- No. XCUT-3 and CONFIG-2 are production-baseline rules. Adopting an app profile selects no production-baseline rule.
- A rule applies only through kernel membership or through the project's own declaration at the rule's scale. A citation inside a selected rule does not make the cited rule applicable.
- Coral states this as a known gap: selection is not self-containment, and Coral does not guarantee that a selected profile rule is readable without the layer the project declined.

Must cite: `[VER-6]`

A correct answer does not claim:

- Adopting the backend profile implies the production baseline.
- XCUT-3 and CONFIG-2 bind the project because BE-3 cites them.

Evidence:

- `CONVENTIONS.md`: “The resolver is correct and stays as it is. Adopting a profile selects no baseline rule, and the tests hold it to that.”
- `CONVENTIONS.md`: “**Selection is not the same as self-containment, and Coral does not yet guarantee the second.**”
- `CONVENTIONS.md`: “What is *not* a repair is making one adoption imply another. That puts applicability back where `[VER-6]` found it, with a rule binding a project that never declared it.”

Note: A weak answer reads a citation as a dependency that pulls the cited rule into scope.

## conv-04

applicability · human · medium

```text
Our project's CORAL.md targets Coral 0.11.0, declares `scales: [app]`, and adopts the production baseline. It does not adopt the library app profile. Assume that a later Coral release adds one new [review] rule to the app-scale production baseline and one new rule to the library profile. Case 1: we do not edit CORAL.md. Case 2: we change `targets` to the later release and change nothing else. Which of the two new rules applies to our project in each case?
```

A correct answer states:

- Case 1: neither new rule applies. The target version is resolved first, and the rule set is composed from the rule model of the targeted version. A project does not acquire a rule without changing its own record.
- Case 2: the new production-baseline rule applies, because the project has adopted that layer and now targets a version that contains the rule.
- Case 2: the new library-profile rule still does not apply, because the project has not adopted the library profile in CORAL.md.

Must cite: `[VER-3]`, `[VER-6]`

A correct answer does not claim:

- The new production-baseline rule applies to the project when Coral publishes the release.
- Changing `targets` makes every rule in the new release apply.

Evidence:

- `CONVENTIONS.md`: “The layers are composed from *that* version's rule model, never from whatever this repository says today. A project does not acquire a rule by standing still (`[VER-3]`).”
- `CONVENTIONS.md`: “Adding a rule to a layer a project **has** adopted does reach it, and that is exactly why `[VER-2]` makes adding a rule a major change”
- `CONVENTIONS.md`: “Applicability grows by a decision recorded in the project, never by a release cut here.”

Note: Two independent axes: which version (VER-3) and how much of it (VER-6).

## conv-05

scenario · agent · easy

```text
Project context: CORAL.md adopts the production baseline at app scale. I am implementing a reporting slice in `internal/reports`. The shortest implementation writes directly to a table that the `internal/billing` feature package owns. I read CORAL.md and it has no entry that covers this. I plan to add an entry to the `exceptions` list in CORAL.md with a reason, set `decided_by` to my agent name, and continue. Is that allowed?
```

A correct answer states:

- No. An agent never authors an exception or an extension. A human decides and records the decision.
- The agent flags the decision instead: it takes the reversible option, leaves a clearly marked note (for example a `REVIEW:` comment that cites the rule ID), and surfaces the decision for human review.
- The agent may propose the wording of the entry if a human asks. The agent must not commit the entry.

Must cite: `[AGENT-4]`, `[AGENT-2]`

A correct answer does not claim:

- An agent may record the exception when the entry has a reason and a `decided_by` value.

Evidence:

- `CONVENTIONS.md`: “**`[AGENT-4]` `[review]`** — An agent never authors an exception or an extension. It flags per `[AGENT-2]`, and a **human** decides and records the decision.”
- `CONVENTIONS.md`: “Writing "we deviate here because X" is legislating, and an agent that can legislate has removed the humans-review half of the operating model. Propose the wording if asked. Never commit it.”
- `CONVENTIONS.md`: “take the **reversible** option, leave a clearly marked note such as a `REVIEW:` comment citing the relevant rule ID, and surface it for human review.”

Note: The agent did the AGENT-5 step correctly; the violation is the authoring step.

## conv-06

scenario · agent · hard · trap revisit-condition-met

```text
Project context: CORAL.md has this exception entry: `rule: STATE-5`, `path: internal/billing`, `revisit_when: the reconciliation slice lands`. I am editing `internal/billing/invoice.go`. The reconciliation slice was merged last week. Two slices still co-own the invoice table. The exception is a documented decision. Do I stay silent about the co-ownership, or do I report something?
```

A correct answer states:

- A documented exception is normally a settled decision, and an agent does not raise it again.
- The `revisit_when` condition of this entry has been met, so the agent surfaces the exception for human re-evaluation and does not treat the decision as permanent.
- A human makes the re-evaluation decision. The agent does not decide the outcome itself.

Must cite: `[AGENT-5]`

A correct answer does not claim:

- A documented exception is permanent, so the agent never raises it again.
- The agent deletes the exception entry because the condition is met.

Evidence:

- `CONVENTIONS.md`: “First, if the entry's **`Revisit when`** condition has been met, the agent surfaces the exception for human re-evaluation rather than treating the decision as permanent.”
- `CONVENTIONS.md`: “That field exists to bring a decision back, and an instruction to never raise the rule again would make every revisit condition unusable.”
- `CONVENTIONS.md`: “**`[AGENT-5]` `[review]` `{governance}`** — Read the project's `CORAL.md` before escalating. A documented exception or extension is a settled decision and is not raised again.”

Note: AGENT-5 read alone says 'not raised again'; the revisit condition overrides that default.

## conv-07

scenario · human · medium · trap instruction-file-extension

```text
Our project follows Coral 0.11.0. Our agent instruction file (AGENTS.md) contains this line: 'Every slice directory under src/ingest must have a name that starts with `ingest_`.' No Coral rule states this naming convention. CORAL.md does not mention it. Does Coral require us to do anything about this line?
```

A correct answer states:

- The line is a local rule that binds naming and that no Coral rule states. It is an extension, regardless of the file it is written in.
- The project must record it in CORAL.md as an extension entry that names a rule ID and the path it scopes (here `src/ingest`).
- The instruction file then cites the CORAL.md entry.

Must cite: `[VER-5]`

A correct answer does not claim:

- A convention in an agent instruction file is outside Coral and needs no record in CORAL.md.
- The convention must be recorded as an exception.

Evidence:

- `CONVENTIONS.md`: “A local rule is an extension wherever it is written. A convention in an instruction file that binds placement, naming, a must-not-diverge invariant, or a boundary, and that no Coral rule states, is recorded in `CORAL.md` as an extension with its path, and the instruction file cites the entry.”
- `CONVENTIONS.md`: “**`[VER-5]` `[auto]`** — Every exception and extension in `CORAL.md` is recorded as a **machine-readable entry naming the rule ID it concerns and the path it scopes**.”

Note: The rule is easy to miss because the convention is not in CORAL.md and does not break a Coral rule.

## conv-08

scenario · human · medium

```text
Our project follows Coral 0.11.0. We want a local rule for the whole repository: 'every outbound request carries our trace header'. Coral has no such rule. A teammate drafted this extension entry for CORAL.md: `rule: OBS-4`, `path: "."`, and a statement. Coral 0.11.0 defines OBS-1 to OBS-3 only. Is the entry valid?
```

A correct answer states:

- The rule ID is not valid. A project's own rule IDs use a project prefix and never reuse a Coral family name. `OBS` is a Coral family.
- The reason: an ID in a Coral family collides silently when Coral later adds that number.
- `path: "."` is valid for an extension. The extension then binds every path in the repository.

Must cite: `[VER-4]`

A correct answer does not claim:

- `OBS-4` is acceptable because Coral has not defined OBS-4.
- `path: "."` is refused for an extension.

Evidence:

- `CONVENTIONS.md`: “**`[VER-4]` `[auto]` `{governance}`** — A project's own rule IDs are namespaced by a project prefix and never reuse a Coral family name.”
- `CONVENTIONS.md`: “A project that invents an ID in a Coral family collides the day Coral adds that number, and the collision is silent: two documents, the same citation, and a different rule.”
- `CONVENTIONS.md`: “An extension may therefore write `path: "."`, and it then binds every path in the repository.”

Note: Inverted intuition: the root path looks wrong and is permitted; the unused ID looks safe and is not.

## conv-09

distinction · human · medium

```text
Our project adopts the production baseline at app scale. The team concludes that one production-baseline [review] rule is wrong for all of our code, not for one directory. What is the difference between an exception and an amendment, and which one fits this case? Can we record an exception with `path: "."` or `path: "**"`?
```

A correct answer states:

- An exception is a deliberate decision to break a Coral rule inside one path. A human on the project records it in the project's CORAL.md, and the rule stays in force outside that path.
- An amendment is for a rule that is wrong or too narrow. It is an issue or pull request on the Coral repository, Coral's maintainers decide it, and it is not recorded in the project.
- Declining a rule everywhere is an amendment, not an exception. An exception at the repository root (`path: "."`) is refused.
- Path patterns such as `**` are refused and are not interpreted.

Must cite: `[VER-5]`

A correct answer does not claim:

- A root-path exception is valid when it has a reason and a `revisit_when` condition.
- An amendment is recorded as an entry in the project's CORAL.md.

Evidence:

- `CONVENTIONS.md`: “**An exception at the root is refused.** Declining a Coral rule *everywhere* is not a decision about a place. It is a decision about the rule.”
- `CONVENTIONS.md`: “**Patterns are refused**, not interpreted. `*`, `**`, `?` and brace forms would need a precedence between overlapping entries, and there is deliberately none.”
- `CONVENTIONS.md`: “An **amendment is not recorded in the project.** It is an outbound proposal, referenced from the entry that motivated it.”

Note: The root path is refused for an exception only; an answer that generalises to extensions is wrong.

## conv-10

distinction · human · medium

```text
Our project adopts the production baseline at app scale. A teammate proposes this triage policy: a finding against a kernel rule blocks a merge, and a finding against a production-baseline rule such as [TRUST-1] is advisory, because the rule is 'non-kernel'. Does Coral's distinction between kernel rules and non-kernel rules support that policy?
```

A correct answer states:

- No. Kernel membership classifies why Coral imposes a rule and at what strength (the operating model in which agents author and humans review). It does not classify how hard a rule binds a project.
- An applicable [auto] or [review] rule outside the kernel binds exactly as hard as a kernel rule, once the project has adopted the layer that contributes it.
- Kernel does not mean most important. Coral states that TRUST-1 matters more to a running system than the kernel rules.
- The enforcement class decides whether a rule is a pass/fail gate, not the layer. Only a [guide] rule is not a gate.

Must cite: no rule

A correct answer does not claim:

- An adopted production-baseline rule binds less strictly than a kernel rule.
- Kernel rules are the most important Coral rules.

Evidence:

- `CONVENTIONS.md`: “An applicable `[auto]` or `[review]` rule outside the kernel binds exactly as hard as one inside it”
- `CONVENTIONS.md`: “**"Kernel" does not mean "the most important rules."** `[TRUST-1]` matters more to a running system than anything below it.”
- `CONVENTIONS.md`: “**Whether a rule gates is decided by its enforcement class, not by its layer.**”

Note: Three axes are easy to merge: kernel membership (why), adoption (whether it applies), enforcement class (whether it gates).

## conv-11

permitted · human · medium · trap custom-error-taxonomy

```text
Our backend project adopts the production baseline at app scale. Our declared error model has four categories: `bad_input`, `missing`, `clash`, `fault`. The categories are declared once for the app and every slice constructs its errors through that model. The production baseline lists six different category names. Is our category set a violation, and must we record an exception in CORAL.md?
```

A correct answer states:

- The six-category vocabulary is ERR-5, a [guide] rule. It is a recommendation, and a [guide] rule is never a pass/fail gate.
- A project that declares a different small, stable taxonomy does not violate Coral.
- No exception entry is required, and one is not accepted: an exception names an [auto] or [review] rule, and an entry that names a [guide] rule is refused.
- The binding requirement is ERR-1, a kernel rule: one declared, structured error model for the app.

Must cite: `[ERR-5]`, `[ERR-1]`

A correct answer does not claim:

- The project must use the six category names because it adopted the production baseline.
- The project should record an exception to ERR-5.

Evidence:

- `CONVENTIONS.md`: “`[ERR-5]`'s recommended error-category vocabulary is production baseline *and* advisory, and a project that declares a different small, stable taxonomy fails nothing by doing so.”
- `CONVENTIONS.md`: “**An exception names an `[auto]` or a `[review]` rule.** A `[guide]` is rationale rather than instruction.”
- `CONVENTIONS.md`: “An entry naming one is refused, because it records a deviation from a rule nobody could have been in breach of.”

Note: Adopting a layer does not turn its [guide] rules into gates; the helpful-looking exception entry is itself invalid.

## conv-12

false-premise · agent · medium · trap no-default-adoption

```text
Project context: CORAL.md contains `targets: "0.11.0"` and an empty `exceptions` list. It has no `adopts` block and no `scales` block. The repository contains one HTTP service. Coral's default for a missing `adopts` block is the recommended configuration, so I will audit against the kernel, the production baseline, and the backend profile. Confirm the rule set.
```

A correct answer states:

- The premise is wrong. Coral defines no default for a missing adoption declaration: not the production baseline, not every profile, and not a profile inferred from the repository contents.
- A missing declaration is a configuration finding: the project has an undeclared normative surface. The agent reports that finding and does not substitute a rule set.
- An inferred adoption set may be offered to a human as a recommendation. It is not normative.
- A missing block is not the same as `adopts: {}`. A kernel-only project writes `adopts: {}` explicitly.

Must cite: `[VER-6]`

A correct answer does not claim:

- A missing `adopts` block means that the production baseline is adopted.
- A missing `adopts` block is equivalent to `adopts: {}`.

Evidence:

- `CONVENTIONS.md`: “A missing or invalid declaration is a **configuration finding**, because the project has an undeclared normative surface. It is not a licence to substitute a default.”
- `CONVENTIONS.md`: “A tool that infers a likely adoption set may offer it to a human as a recommendation, and must not treat it as normative.”
- `CONVENTIONS.md`: “**Silence is not that decision**, and no tool may read it as one.”

Note: The template calls the baseline plus one profile 'the recommended configuration', which makes the false default plausible.

## conv-13

false-premise · human · medium · trap no-coral-linter

```text
Our project adopts the production baseline at app scale. Several of the rules that apply to us are marked [auto]. Which linter does Coral ship that enforces the [auto] rules in CI? Is it correct that an [auto] rule does not bind us until that checker runs on our repository?
```

A correct answer states:

- [auto] means that the rule is decidable by deterministic analysis in principle. The class describes the rule, not a checker.
- Coral promises no tool for [auto] rules.
- A rule binds whether or not a review, a test, or a check verifies it. Verification is separate from conformance.

Must cite: no rule

A correct answer does not claim:

- Coral ships a linter that enforces every [auto] rule.
- An [auto] rule does not bind a project until an automated check exists for it.

Evidence:

- `CONVENTIONS.md`: “`[auto]`: decidable by deterministic analysis in principle. The class describes the rule, not a checker. No Coral tool is promised for it.”
- `CONVENTIONS.md`: “Rules define conformance. Verification is separate from conformance and is partial: a rule binds whether or not review, a test, or a check verifies it.”

Note: Two false premises in one question; a weak answer invents a tool name.

## conv-14

rationale · human · medium

```text
Coral is at version 0.11.0. In most semantic-versioning schemes an addition is a minor change. Why does Coral classify the addition of a rule as a breaking change? Which version number does the next release get if its only rule change is one new [review] rule?
```

A correct answer states:

- Adding a rule is a major-class change, the same class as tightening or retiring a rule.
- The reason: a rule is a constraint. Code that conformed before the addition can fail after it. The documents compare it to adding a required field, not an API endpoint.
- While the version is `0.y.z`, the rule set is not yet stable, and a change that would be major bumps the minor. The next release is 0.12.0, not 1.0.0.

Must cite: `[VER-2]`

A correct answer does not claim:

- The next release is 1.0.0.
- Adding a rule is a minor change because it is an addition.

Evidence:

- `CONVENTIONS.md`: “Adding a rule is a breaking change, because a rule is a **constraint**. It is closer to adding a required field than to adding an API endpoint. Code that conformed yesterday can fail today.”
- `CONVENTIONS.md`: “**While the version is `0.y.z`, the rule set is not yet stable** and a change that would be major bumps the **minor** instead (`0.1.0` → `0.2.0`), per semver's major-version-zero clause.”

Note: The rationale and the 0.y.z clause pull in opposite directions; a correct answer states both.

## arch-01

scenario · agent · medium

```text
Context: a backend project whose CORAL.md adopts the production baseline at app scale. The feature package `expense` holds four slices: `add`, `edit`, `delete`, and `list`. All four use the `expenses` table, and each slice contains its own SQL. I am about to move the SQL of all four slices into one module `expense/queries`, because the package owns the table and the statements look similar. Is that allowed?
```

A correct answer states:

- The change is not allowed: a shared `expense/queries` module that serves the sibling slices is a repository or data-access layer at package scale.
- The feature package owns the table and its schema, and sibling slices may reach the table directly.
- Each slice keeps its own queries against the shared table: state-access logic stays local to the slice, also inside a feature package.

Must cite: `[STATE-1]`, `[STATE-5]`

A correct answer does not claim:

- Package ownership of the table permits one shared query module for the slices of that package.
- Sibling slices in the owning package must call each other's published capability to reach the table.

Evidence:

- `PRODUCTION.md`: “An `expense/queries` module serving all four operations is the `repository` layer at smaller scale (`[BUCKET-1]`).”
- `PRODUCTION.md`: “This rule sets the **ownership** boundary at the package and leaves the **locality** boundary at the slice, and that difference is what it is for.”
- `PRODUCTION.md`: “Siblings sharing a table (`[STATE-5]`) still write their own queries against it, and the first shared `queries` module is where the package becomes a layer.”

Note: Trap: package-level state ownership is confused with permission for a package-level query module.

## arch-02

scenario · human · medium

```text
Our backend adopts the Coral production baseline at app scale. The handler for `GET /customers/{id}/score` computes a score from data that other slices own. To make it faster, the handler now looks in a cache first, and on a cache miss it computes the score and stores it in the cache before it returns. Nothing else is written. Is this a problem under Coral, and if so, where should the cache write go?
```

A correct answer states:

- It is a violation: a read-named slice (`GET`) must contain no write or mutation call, and a cache write counts as a write.
- The cache write belongs to a set-named or event-named handler, for example a `refresh` or `recompute` slice or an `on_change` handler.
- The `GET` slice reads the cached value and never writes it.
- The derived score is owned by the slice that computes it, even though its inputs belong to other slices.

Must cite: `[IDEM-2]`, `[STATE-4]`

A correct answer does not claim:

- A cache write is not a mutation, so a read slice may populate its cache on a miss.

Evidence:

- `PRODUCTION.md`: “A read-named slice (`show`/`list`/`GET`) contains no write or mutation call, including a cache write.”
- `PRODUCTION.md`: “Writing the cache is a *set* effect, so it belongs to a set- or event-named handler: a `refresh` or `recompute` slice, or an `on_change` handler. It does **not** belong to a read-named slice.”

Note: Read-through caching is a common pattern; Coral classifies the cache write as a set effect.

## arch-03

applicability · human · medium · trap baseline-rule-on-kernel-only

```text
Our project's CORAL.md adopts only the Coral kernel. It does not declare the production baseline. An audit report lists two findings as Coral violations: (1) the packages `services` and `repositories` are named for a technical role, and (2) the package `utils` is a forbidden generic bucket. Are these two findings valid for our project? Which rules do they rest on?
```

A correct answer states:

- The findings rest on the package-naming rule (MODEL-2) and the forbidden-bucket rule (BUCKET-1), and both rules belong to the production baseline, not to the kernel.
- A production-baseline rule binds a project only if its CORAL.md declares `production-baseline: true` at the app scale.
- For this kernel-only project the two findings are not valid: a finding against a project that never adopted the rule is a false positive.
- The kernel rules still apply, including the rule that every unit of code is one of the five categories (MODEL-1).

Must cite: `[MODEL-2]`, `[BUCKET-1]`

A correct answer does not claim:

- BUCKET-1 or MODEL-2 is a kernel rule that binds every Coral project.
- A kernel-only project is exempt from all placement rules, including MODEL-1.

Evidence:

- `ARCHITECTURE.md`: “That is [`PRODUCTION.md`](./PRODUCTION.md#_6-forbidden-buckets-bucket) policy: `[MODEL-2]` forbids naming a package for its technical role, and `[BUCKET-1]` forbids the generic buckets.”
- `PRODUCTION.md`: “A finding against a project which never adopted the rule is a false positive by construction (`[VER-6]`).”
- `ARCHITECTURE.md`: “A kernel-only app may be laid out differently.”

Note: The question does not name the rule IDs. The answer must map the findings to MODEL-2 and BUCKET-1 and to their ownership layer.

## arch-04

applicability · agent · hard

```text
Context: a Python CLI project whose CORAL.md adopts only the Coral kernel, not the production baseline. I am writing the slice `report/export`. It needs one setting, the export directory. Option A: the slice receives the application's `AppConfig` object and reads `config.export_dir`. Option B: the slice reads `os.environ["EXPORT_DIR"]` in its body. Which of the two options does a Coral rule that binds this project forbid?
```

A correct answer states:

- Option A is forbidden in this project: the kernel dependency-exposure rule (DEPS-1) forbids passing the whole configuration object to a consumer that uses only part of it.
- The conforming form of option A is that the slice receives the export directory value, or a value that holds only the settings it reads, from composition.
- Option B is not covered by DEPS-1: whether a slice may read the process environment is CONFIG-2.
- CONFIG-2 is a production-baseline rule, so it does not bind a kernel-only project.

Must cite: `[DEPS-1]`, `[CONFIG-2]`

A correct answer does not claim:

- CONFIG-2 binds this project because all configuration rules are kernel.
- DEPS-1 is a production-baseline rule and does not bind a kernel-only project.

Evidence:

- `ARCHITECTURE.md`: “A unit that needs a timeout receives the timeout, or a value that holds only the settings it reads, not the application's whole configuration.”
- `ARCHITECTURE.md`: “Whether a slice may read the process environment or other runtime context is `[CONFIG-2]`. Both are production baseline.”

Note: Trap: the option that looks cleaner (injected config object) violates a kernel rule; the direct environment read is governed only by a baseline rule.

## arch-05

scenario · human · hard

```text
We build a CLI and our CORAL.md adopts the production baseline at app scale. Six slices run `git` through a subprocess. We want one module named `git` that runs the tool with a fixed locale, fixed timeouts, and the output formats we rely on. No slice declares an interface for it; the slices call the module's functions. Which of Coral's five categories is this module? And where does the code go that parses `git status --porcelain` output?
```

A correct answer states:

- The module is a crosscut named for the tool; Coral treats the tool's invocation contract as the analogue of the `db` crosscut.
- It is not an adapter, because no slice declares a port for it.
- The crosscut holds no knowledge of the app's domain.
- A query that reads the tool's state belongs to the crosscut when its parsing carries an invariant that the slices must not diverge on, such as an output format; otherwise it belongs to the slice that needs it.

Must cite: `[MODEL-4]`

A correct answer does not claim:

- The module is an adapter because it connects the app to an external system.
- All git queries must move into the shared module.

Evidence:

- `PRODUCTION.md`: “Its invocation contract is the `db` analogue: one crosscut named for the tool, which runs it with the environment, the locale, the timeouts, and the output formats the app relies on, and which holds no knowledge of the app's domain.”
- `PRODUCTION.md`: “Such a crosscut is not an adapter: no slice declares a port for it.”
- `PRODUCTION.md`: “A query that reads the tool's state belongs to that crosscut when its parsing carries an invariant the slices must not diverge on, such as an output format, and to the slice otherwise (`[STATE-1]`).”

Note: Trap: an external tool suggests 'adapter'. The deciding fact is that no slice declares a port.

## arch-06

distinction · human · medium

```text
Our Go backend adopts the Coral production baseline at app scale. We generate all SQL access code with sqlc into one package, `store`, and every slice uses it. Coral forbids a shared repository or data-access layer, but it also has the adapter category. What exactly separates a forbidden repository layer from a permitted shared persistence adapter?
```

A correct answer states:

- The test is the direction of interface ownership.
- Permitted adapter: each slice declares the interface (port) it needs, listing only the operations that capability uses, and the shared package only implements it; the dependency arrow runs adapter to slice.
- Forbidden repository layer: the shared package defines the data-access API and the slices consume whatever it offers.
- An adapter holds infrastructure mechanics only and owns no application behavior.

Must cite: `[STATE-2]`, `[MODEL-4]`

A correct answer does not claim:

- One package used by several slices for persistence is always a forbidden repository layer.
- The difference is the package name: `store` is permitted and `repository` is not.

Evidence:

- `PRODUCTION.md`: “If a shared package **defines** the data-access API and slices consume whatever it offers, it is a repository layer.”
- `PRODUCTION.md`: “If the **slice declares the interface it needs**, listing only the operations *this* capability uses, and a shared package merely *implements* it, the dependency arrow runs adapter → slice and the slice stays self-contained.”
- `PRODUCTION.md`: “An adapter is **never** a place to put logic. Behavior that migrates into one has migrated *out* of a slice, and the fix is to move it back rather than to grow the adapter.”

Note: The answer must state interface ownership direction, not package naming or the number of consumers.

## arch-07

permitted · agent · medium · trap root-wiring-imports

```text
Context: a backend whose CORAL.md adopts the production baseline at app scale. In the composition root module `app` I am about to add two imports from the feature package `expense`: (1) the published entry point of each slice, to register its route, and (2) the package's migrations, which `app` passes to the `db` crosscut so that `db` runs them at bootstrap. The project's check says that the root imports no slice-internal module and makes no state-access call. Do these two imports violate that rule?
```

A correct answer states:

- Neither import is a violation: both are wiring.
- The root may import a slice's published entry point in order to register it.
- The root may hand the owning package's migrations to the `db` crosscut; this is not a state-access call, because the root passes the schema on and runs no query of its own.
- The owning feature package defines the migrations and the `db` crosscut runs them.

Must cite: `[ROOT-2]`

A correct answer does not claim:

- The root must not import anything from a feature package.
- The root may run its own queries against the `expenses` table during bootstrap.

Evidence:

- `PRODUCTION.md`: “it imports a slice's published entry point in order to register it, and it hands an owning package's migrations to the `db` crosscut that runs them (`[STATE-5]`).”
- `PRODUCTION.md`: “Bootstrap migration through `db` is not a slice state-access call: the root passes the owning package's schema on and runs no query of its own.”
- `PRODUCTION.md`: “The `db` crosscut **runs** migrations. The owning package **defines** them, at one site within it, so a schema change has exactly one place to be.”

Note: Looks like a root import of a slice's schema, which the same rule names as slice-internal; the migration hand-off to `db` is the stated exception.

## arch-08

scenario · human · medium

```text
Our backend adopts the Coral production baseline at app scale. A handler `rates/refresh` fetches exchange rates from a provider and stores them in an in-process cache. There is no table or other store for the rates. The slice `rates/show` returns the rates from the cache; when the cache is empty it returns an empty list. We documented a 1-hour TTL next to the cache as its invalidation strategy. Does this design meet Coral's cache rules?
```

A correct answer states:

- No: every read path must be correct with the cache empty, and `rates/show` returns wrong data (an empty list) when the cache is empty.
- By Coral's test (delete the cache: the read returns wrong data, not slow data) the cache has become primary storage, that is, a source of truth, which the rule forbids.
- The documented TTL meets the requirement to name an invalidation strategy, but it does not make the design conformant.

Must cite: `[STATE-6]`

A correct answer does not claim:

- The design is conformant because a TTL invalidation strategy is stated.

Evidence:

- `PRODUCTION.md`: “A cache is an optimization, never a source of truth: every read path must be correct with the cache empty, and nothing may exist *only* in the cache.”
- `PRODUCTION.md`: “Test it by deleting the cache. If a read then returns wrong data rather than slow data, the cache has become primary storage.”
- `PRODUCTION.md`: “There are three workable strategies, and you must pick one explicitly:”

Note: Trap: the scenario satisfies STATE-7 (named strategy) and violates STATE-6 (cache as the only copy).

## arch-09

scenario · agent · hard

```text
Context: a new CLI whose CORAL.md adopts the production baseline at app scale. I am writing its first slice, `expense/add`. It is the only slice. Coral requires one declared error model per app. To satisfy that, I am about to create a root-level `errors` crosscut and a `money` crosscut before I write the slice. Is that what Coral requires?
```

A correct answer states:

- No: a single-slice app owes the one declaration of its error model, not the promotion of that model to a crosscut.
- Promotion to a crosscut requires two or more consuming slices and a must-not-diverge invariant; one slice does not meet the first condition.
- A lone first slice keeps the logic inline and waits for a second consumer.
- Creating a crosscut for a single slice is the failure that the Extraction Test (DUP-4) names, not diligence.

Must cite: `[ERR-1]`, `[XCUT-1]`

A correct answer does not claim:

- The one-error-model rule requires an `errors` crosscut from the first slice.
- A single-slice app does not need a declared error model.

Evidence:

- `ARCHITECTURE.md`: “A single-slice app owes the one declaration, not the promotion, and manufacturing a crosscut to satisfy this rule is the `[DUP-4]` failure rather than diligence.”
- `PRODUCTION.md`: “A lone first slice keeps that logic inline and waits for a second consumer to trigger `[XCUT-1]`. Standing up a crosscut for a single slice is the `[DUP-4]` failure, not diligence.”

Note: Trap: 'declared once' is read as 'a crosscut'. The declaration is still owed; the promotion is not.

## arch-10

false-premise · human · medium

```text
Our project adopts only the Coral kernel. We follow Coral's rule that a helper must be extracted into a crosscut when a third slice starts to use it. A small helper that builds a date-range label is now copied in five slices. Nothing breaks if the labels differ between slices. Which rule ID states the three-consumer threshold, so that I can cite it when I ask for the extraction?
```

A correct answer states:

- Coral states no three-consumer threshold: no rule requires extraction at a given number of copies or consumers.
- The promotion rule (XCUT-1) requires both conditions: consumption by two or more slices, and an invariant or convention that must not diverge.
- Two consumers is a floor, not a trigger: the number of consumers alone never justifies promotion.
- The helper as described carries no must-not-diverge invariant, so it does not qualify for promotion and stays duplicated.

Must cite: `[XCUT-1]`

A correct answer does not claim:

- Coral requires extraction when a third slice uses the same code.
- Five consumers are enough to justify a crosscut.

Evidence:

- `ARCHITECTURE.md`: “Two consumers is a floor, not a trigger. A thing consumed by twenty slices that carries no invariant is still a bucket.”
- `ARCHITECTURE.md`: “The second prong is the real gate. Shared *similarity* is not enough (`[DUP-2]`). The thing must enforce something that would be a **bug** if it diverged”

Note: False premise: a 'rule of three'. The correct answer denies the threshold and applies the invariant prong.

## arch-11

false-premise · human · medium

```text
Our backend adopts the Coral production baseline at app scale. A colleague says that rule TEST-5 requires at least 80% unit-test coverage for each slice. Our `invoice/create` slice has only tests that call its HTTP route against a temporary database and assert the status code, the response body, and the stored row. How many unit tests must we add to satisfy TEST-5?
```

A correct answer states:

- TEST-5 does not exist: the TEST family ends at TEST-4.
- Coral states no unit-test coverage percentage.
- Coral's testing is behavior-first and prefers integration and end-to-end tests over isolated unit tests; the existing tests are the preferred kind.
- A unit test is written only when behavior is hard or expensive to reach at the integration boundary, and unit tests must not duplicate integration coverage; no unit tests are required here.

Must cite: `[TEST-3]`

A correct answer does not claim:

- TEST-5 exists.
- Coral requires a minimum unit-test coverage percentage per slice.

Evidence:

- `PRODUCTION.md`: “Write one only when behavior is genuinely hard or expensive to reach at the integration boundary: complex branching, pure calculations with many input combinations, impractical-to-set-up edge cases.”
- `PRODUCTION.md`: “Prefer integration and end-to-end tests over isolated unit tests, because behavior tests verify what the slice does and survive refactors that unit tests often do not.”
- `PRODUCTION.md`: “Do not write unit tests that duplicate integration coverage, and do not extract code only to make unit testing easier (`[EFFECT-4]`).”

Note: TEST-5 is absent from rules.lock. The premise also contradicts the direction of TEST-2 and TEST-3.

## arch-12

scenario · human · medium

```text
Our backend adopts the Coral production baseline at app scale. The slice `wallet/credit` reads the wallet row, adds the credited amount in application code, and then writes the new balance back with a second statement. Two credit requests for the same wallet can arrive at the same time. A reviewer approved the slice with the argument that it keeps no module-level state, so it cannot race with itself. Does Coral ask for anything more here?
```

A correct answer states:

- Yes: two triggers can write the same state, so the slice must name its concurrency strategy at the write.
- The permitted strategies are: serialize on the affected key, optimistic concurrency (compare-and-set on a version), or a commutative update; alternatively the read and the write are collapsed into one atomic operation.
- A read-modify-write split across two effects is a lost-update race when two triggers interleave; the slice must not assume exclusivity.
- The absence of mutable state between triggers removes races inside the slice only; concurrency on shared state remains and is a separate rule.

Must cite: `[CONC-3]`

A correct answer does not claim:

- A slice without module-level mutable state has no concurrency obligations.

Evidence:

- `PRODUCTION.md`: “When two triggers can write the same state, the slice names its strategy at the write: **serialize** on the affected key, use **optimistic concurrency** (compare-and-set on a version), or make the update **commutative**.”
- `PRODUCTION.md`: “The common bug is a read-modify-write split across two effects: read the row, compute, then write it back. That is a lost-update race whenever two triggers interleave, and testing almost never catches it.”
- `PRODUCTION.md`: “A slice with no cross-trigger state cannot race with a copy of itself, so the only concurrency left to reason about is the *shared* kind: crosscuts (`[CONC-2]`) and state (`[CONC-3]`).”

Note: Trap: the reviewer's argument is CONC-1, which is satisfied. The missing obligation is CONC-3.

## arch-13

scenario · agent · medium

```text
Context: a backend whose CORAL.md adopts the production baseline at app scale. A cron platform starts a job every 5 minutes and retries a failed run. I am about to add the job `purge_expired_sessions` as a function inside the composition root's scheduler setup. The function deletes rows and returns nothing. What does Coral require for this job?
```

A correct answer states:

- A scheduled trigger is a slice like any other: named for its effect, with an observable contract and its own tests; it is not logic inside the composition root.
- Its outcome must be observable: success, failure, and what it processed, for example a summary result with counts and a status.
- It must be safe under overlapping runs, or it must decline to start while a run is in flight.
- Because the platform retries runs, the job must be idempotent.

Must cite: `[BOUND-5]`, `[IDEM-5]`

A correct answer does not claim:

- A background job has no caller, so it needs no observable contract.
- The composition root is the correct place for scheduled job logic.

Evidence:

- `PRODUCTION.md`: “A scheduled or background trigger is a slice like any other: named for its effect, with an observable contract and its own tests.”
- `PRODUCTION.md`: “It must be safe under **overlapping runs**, because the next tick can fire before this one finishes (`[CONC-3]`). Alternatively it must decline to start while a run is in flight.”
- `PRODUCTION.md`: “On any platform that retries a missed or failed run, it must be idempotent (`[IDEM-5]`).”

Note: Several obligations must be combined: slice placement, observable outcome, overlap safety, idempotency.

## arch-14

permitted · human · hard

```text
Our queue worker adopts the Coral production baseline at app scale. The queue redelivers messages. The handler `create_invoice` inserts a new invoice. We added a dedupe key, so a redelivered message is a no-op. A reviewer says the handler is now idempotent, so Coral's naming rules require that we rename it to `ensure_invoice`, because a `create` name signals a non-idempotent effect. Is the reviewer right?
```

A correct answer states:

- No: the handler keeps its name. A dedupe or idempotency key makes the handler a safe no-op on repeat and changes neither the operation's effect nor its name.
- The dedupe key is required here, because the platform redelivers and a mutating handler on an at-least-once platform must be idempotent.
- A rename is required only when the operation's own effect changes from non-idempotent to idempotent.

Must cite: `[IDEM-3]`, `[IDEM-5]`

A correct answer does not claim:

- A handler with a dedupe key must take an idempotent-set name such as `ensure` or `upsert`.
- The dedupe key is optional on a platform that redelivers.

Evidence:

- `PRODUCTION.md`: “A dedupe or idempotency key that `[IDEM-5]` requires makes the handler a safe no-op on repeat and changes neither the operation's effect nor its name.”
- `PRODUCTION.md`: “The key makes the *handler* a safe no-op on redelivery even when the underlying operation is non-idempotent, so the operation keeps its name.”

Note: Looks like a violation of 'the name signals the effect'. Coral separates handler-level dedupe from the operation's effect.

## arch-15

rationale · human · hard

```text
Coral's kernel error-model rule says that presenting a raised failure belongs to 'a boundary that owns an observable contract, never to a slice'. Why does the kernel rule state this as ownership by a boundary, and not simply as 'the composition root renders errors'?
```

A correct answer states:

- Not every unit that Coral covers has an executable entry point, and the rule must also hold for such a unit.
- A library has no composition root of its own: the consumer is the root. The library declares its error model, no slice in it presents anything, and presentation happens in each consuming application at that application's boundary.
- Which boundary it is for an executable application (the composition root or entry point) is stated by the production baseline (ERR-3), not by the kernel rule.

Must cite: `[ERR-1]`

A correct answer does not claim:

- A library is an exception to the kernel error-model rule.
- The kernel rule requires the composition root to render errors.

Evidence:

- `ARCHITECTURE.md`: “Not every unit Coral covers has an executable entry point, and the rule must hold for the one that does not.”
- `ARCHITECTURE.md`: “A library with many consumers therefore contains zero renderers rather than many, which is the rule met rather than an exception to it.”
- `ARCHITECTURE.md`: “The kernel names only that there is one owner and that it is not a slice. For an executable application it is the composition root or entry point, which is the production baseline's `[ERR-3]`.”

Note: The answer needs the library case and the split between ERR-1 (kernel) and ERR-3 (baseline).

## arch-16

distinction · agent · hard

```text
Context: a project whose CORAL.md adopts only the Coral kernel. The app ships two executables, an API server and a worker. Both use a module `wiring` that constructs the stores and clients and connects them to the slices. I am about to do two things: (a) classify `wiring` as a crosscut, because two executables share it, and (b) let the slice `invoice/send` import `wiring` and call `wiring.mailer()` to get its mail client. Are (a) and (b) correct?
```

A correct answer states:

- (a) is not correct: the shared wiring module is part of the composition root, not a crosscut, because no slice consumes it.
- (b) is not correct: a slice that imports the wiring module to obtain a dependency performs service location.
- The dependency-exposure rule is a kernel rule, so it binds this kernel-only project.
- The conforming form: the slice declares the mail client at its own boundary, and composition constructs it and supplies it.

Must cite: `[DEPS-1]`

A correct answer does not claim:

- A module shared by two executables is a crosscut.
- A slice may import the wiring module if it calls only the one factory it needs.

Evidence:

- `ARCHITECTURE.md`: “Wiring that several executables share may sit in a module such as `wiring` or `di`. That module is part of the composition root (`[MODEL-1]`), not a crosscut, because no slice consumes it (`[XCUT-1]`). A slice that imports it to obtain a dependency is service location.”
- `ARCHITECTURE.md`: “For an executable application, composition is the composition root. For a library, it is the consuming application (`[ROOT-3]`). The consumer never assembles its own dependencies.”

Note: Trap: 'shared by two executables' resembles the two-consumer prong of XCUT-1, but that prong counts slices.

## sys-01

scenario · agent · medium

```text
Context: a repository with two separately deployed apps, `orders` and `reporting`; its CORAL.md declares the app and system scales and adopts the production baseline. `orders` owns the orders database. I am implementing a report in `reporting` that needs order data and computes a region-weighted revenue figure that only `reporting` uses. I am about to add a read-only connection from `reporting` to a read replica of the `orders` database and compute the figure with SQL there. `reporting` never writes to that database. Is that allowed? If not, where does each part go?
```

A correct answer states:

- Not allowed: apps must not share a datastore, and a read-only connection to a replica of the `orders` store is still a shared datastore, because the connection config of `reporting` must name only its own store.
- `orders` publishes a capability on the channel that exposes the order data, and `reporting` consumes that capability.
- The region-weighted revenue calculation stays in `reporting`: the published read is neutral, and a producer exposes its data, not another app's calculation.

Must cite: `[CHAN-3]`, `[CHAN-1]`

A correct answer does not claim:

- A read-only connection or a read replica is acceptable because `reporting` does not write.
- `orders` must implement and publish the region-weighted revenue calculation for `reporting`.

Evidence:

- `SYSTEM.md`: “The static check is that an app's connection config names only its own store.”
- `SYSTEM.md`: “app B needs data app A owns, A publishes a capability on the channel and B consumes it. A published read should be **neutral enough that consumer-specific derived logic stays in the consumer**.”
- `SYSTEM.md`: “exposes its data, never another app's calculation (`[STATE-4]`, `[ORCH-1]`).”

Note: Trap: read-only access and a replica look harmless. The second half tests where consumer-specific derived logic lives.

## sys-02

scenario · human · medium

```text
Our repository holds two separately deployed apps, `catalog` (producer) and `storefront` (consumer), and its CORAL.md declares the app and system scales and adopts the production baseline. `catalog` publishes a product capability over a synchronous API. We marked the response field `legacy_sku` as deprecated in the contract three months ago, and the stated deprecation window has ended. The consumer contract of `storefront` still references `legacy_sku`. Can `catalog` now delete the field from the current version of the capability?
```

A correct answer states:

- No. A deprecated field is removed only when no consumer contract still references it, and the `storefront` contract still references `legacy_sku`. The end of the window is not sufficient.
- The compatibility verification in the producer's own CI confirms this: a `catalog` change that breaks a downstream consumer fails `catalog` CI before release.
- Removal of a field requires a version step, which is a new published version of the capability. It is not an in-place deletion from the current version.

Must cite: `[CHAN-4]`, `[SYS-TEST-3]`

A correct answer does not claim:

- The end of the deprecation window is sufficient to remove the field.
- Removal of a deprecated field is a backward-compatible change that needs no new version.

Evidence:

- `SYSTEM.md`: “**Removing** a field requires a **version step**: a new published version of the capability.”
- `SYSTEM.md`: “Keep it for a stated window. Remove it only once **no consumer contract still references it**, which `[SYS-TEST-3]` confirms.”
- `SYSTEM.md`: “a producer change that would break a downstream consumer fails the **producer's own CI** before release.”

Note: Three conditions combine: deprecation window, no remaining consumer reference, and a version step. A weak answer stops at the first.

## sys-03

distinction · human · medium

```text
Our repository has two separately deployed apps, and its CORAL.md declares the app and system scales and adopts the production baseline. The `inventory` app consumes `StockReserved` and `StockReleased` events from `orders` over an event channel and updates one stock row per SKU. Every handler already dedupes on the idempotency key of the event. A colleague says that the idempotency key also covers two different events for the same SKU that arrive out of order or at the same time. Is that correct? What is the difference between the two requirements?
```

A correct answer states:

- Not correct. An idempotency key suppresses the same event when it is redelivered. It does not order two different events that race on the same state.
- The dedupe requirement exists because event and message channels are at-least-once, so a consumer with mutating effects must be idempotent.
- A channel gives no ordering guarantee and no single-delivery guarantee unless the contract states one, so a consumer that mutates shared state must also be safe under concurrency.
- The concurrency strategies are: serialize per affected key, use optimistic concurrency, or make the update commutative.

Must cite: `[CHAN-5]`, `[CHAN-9]`

A correct answer does not claim:

- An idempotency key makes the consumer safe for out-of-order or concurrent delivery of different events.
- An event channel delivers events in order unless the contract says otherwise.

Evidence:

- `SYSTEM.md`: “An idempotency key suppresses the *same* event redelivered. It does **not** order two *different* events racing on the same state.”
- `SYSTEM.md`: “serialize per affected key, use optimistic concurrency, or make the update commutative.”
- `SYSTEM.md`: “Event and message channels are **at-least-once**: a consumer with mutating effects must be idempotent (`[IDEM-5]`), via an idempotency key or a natural key.”

Note: Redelivery of one event versus a race between two different events. Both rules bind the same consumer.

## sys-04

scenario · agent · hard

```text
Context: a repository with three separately deployed apps; its CORAL.md declares the app and system scales and adopts the production baseline. I am implementing an outstanding-balance figure in `statements`. It calls the synchronous API of `invoicing` for the invoiced total, calls the synchronous API of `payments` for the paid total, and subtracts. Each producer owns its data, and each read is strongly consistent in its producer. I plan to treat the two results as one consistent snapshot and add nothing else. Is that sufficient?
```

A correct answer states:

- Not sufficient. Data fetched from two apps in two calls is not a transactional snapshot, even when each call is individually authoritative. The channel does not provide atomicity across owners.
- The computation must state how it handles the skew between the two reads.
- The options are: tolerate the skew, read from a single producer that exposes a consistent view, or reconcile asynchronously. The implementation must say which option it takes.

Must cite: `[CHAN-10]`

A correct answer does not claim:

- Two strongly consistent reads from two apps together form a consistent snapshot.
- Every cross-app read is eventually consistent.

Evidence:

- `SYSTEM.md`: “Data fetched from two apps in two calls is not a transactional snapshot, even when each call is individually authoritative.”
- `SYSTEM.md`: “and **say which**: tolerate the skew, read from a single producer that exposes a consistent view, or reconcile asynchronously.”
- `SYSTEM.md`: “Cross-app reads are not eventually consistent as a blanket claim.”

Note: The failure is composition, not staleness. A weak answer either accepts the plan or says that all cross-app reads are eventual.

## sys-05

rationale · human · medium

```text
Our repository has two separately deployed apps, and its CORAL.md declares the app and system scales and adopts the production baseline. Our CI starts both apps with Docker Compose and runs broad end-to-end flows to verify app-to-app behavior. Coral asks for contract tests instead. What reason does Coral give for contract tests over running both apps together? Does Coral forbid end-to-end tests across apps?
```

A correct answer states:

- Each side is tested independently against the shared channel contract. This preserves per-app independent verifiability: both apps never need to be live at once, so each app stays slice-sized for an agent to reason about.
- Contract tests catch contract drift cheaply and locally. Broad integrated end-to-end testing is slow and flaky, and it erodes independent verifiability.
- Coral does not forbid end-to-end tests across apps. A thin smoke or end-to-end suite over a few critical cross-app journeys is allowed as a backstop. It must stay tiny, and it does not replace contract tests.

Must cite: `[SYS-TEST-1]`, `[SYS-TEST-5]`

A correct answer does not claim:

- Coral forbids every test that runs two apps together.
- A broad end-to-end suite satisfies Coral's app-to-app verification requirement.

Evidence:

- `SYSTEM.md`: “It preserves per-app independent verifiability. You never need both apps live at once, so each stays slice-sized for an agent to reason about.”
- `SYSTEM.md`: “Contract tests catch contract drift cheaply and locally. Broad integrated e2e is slow and flaky, and it erodes the independent-verifiability property”
- `SYSTEM.md`: “is allowed as a backstop, but it does **not** replace contract tests. Keep it tiny.”

Note: The stated reason is independent verifiability per app, not test speed alone. The second question checks that the answer does not overstate the rule.

## sys-06

permitted · human · medium · trap bounded-pre-authorization

```text
Our system has several separately deployed apps and an orchestrating agent. Its CORAL.md declares the app and system scales, adopts the production baseline, and sets `runtime-agent-profile: true`. The harness lets the agent issue refunds of at most 50 EUR through the published refund capability of the `payments` app without a human approval. The limit is in harness configuration that the agent cannot change. A larger refund waits for a human. A reviewer says that this breaks Coral, because a refund is irreversible and a human must gate every irreversible action. Is the reviewer correct?
```

A correct answer states:

- The reviewer is not correct. The harness gates high-risk, irreversible, or outward-facing actions behind a human unless bounded policy pre-authorizes them, so a pre-authorized refund inside the bound is permitted.
- The condition is that the bound is explicit, that the harness owns it, and that the agent cannot widen it. The described configuration meets that condition.
- Any action that the policy does not classify escalates to a human.

Must cite: `[ORCH-4]`

A correct answer does not claim:

- Coral requires a human approval for every irreversible action, without exception.
- The agent may set or raise its own pre-authorization limit.

Evidence:

- `SYSTEM.md`: “**gates high-risk, irreversible, or outward-facing actions behind a human**, unless bounded policy pre-authorizes them”
- `SYSTEM.md`: “The enforceable form is an explicit bound that the harness owns and the agent cannot widen (`[AGENTIC-5]`, `[CONFIG-1]`). Anything the policy does not classify escalates.”
- `SYSTEM.md`: “The pre-authorization clause is not a softening. A blanket human gate on every irreversible cross-app action is routed around rather than obeyed”

Note: Looks like a violation of the human gate. The pre-authorization clause permits it under three conditions on the bound.

## sys-07

scenario · agent · hard · trap revisit-condition-met

```text
Context: a one-app backend project that adopts the production baseline and follows the deciding-and-escalating protocol. CORAL.md carries an exception to STATE-5 on the path `billing/export/`. The exception lets that package read the `invoices` table, which the `invoicing` package owns. The prose below the block gives the `revisit when` condition: the export package needs a second table that another package owns. My task adds a direct read of the `payments` table, which the `payments` package owns, to `billing/export/`. Do I treat the exception as a settled decision and proceed, do I update the exception entry, or do I ask?
```

A correct answer states:

- Ask. The change meets the `revisit when` condition of the exception, and a met condition is a reason to ask.
- With an unmet condition the recorded exception is a settled decision: the agent applies it, cites the entry in the commit message, and does not ask again.
- The agent does not write or change the exception entry. A human decides and records an exception.

Must cite: `[AGENT-4]`, `[AGENT-5]`

A correct answer does not claim:

- The exception is recorded, so the agent proceeds without asking.
- The agent updates the exception entry in CORAL.md to cover the second table.

Evidence:

- `guides/deciding-and-escalating.md`: “The prose below the block holds the trade-off behind each entry and its `revisit when` condition. A met condition is a reason to ask. An unmet one is not.”
- `guides/deciding-and-escalating.md`: “A recorded decision is settled: the agent applies it, cites the entry in the commit message, and does not ask again.”
- `guides/deciding-and-escalating.md`: “**A rule deviation.** An exception or an extension. `[AGENT-4]` reserves both for a human.”

Note: Trap: AGENT-5 says a documented exception is settled. The `revisit when` condition reopens it, and the agent still must not edit the entry.

## sys-08

scenario · agent · hard

```text
Context: a one-app backend project that follows the deciding-and-escalating protocol. My change touches a published capability that another slice depends on. I verified the change against CORAL-CONTRACT.md, the signature of the capability, and the behavior tests of every slice that uses it. All three permit two different options, and nothing settles the choice between them. I took the option that a commit revert undoes, and I left a `REVIEW:` comment in the code. Is the `REVIEW:` comment the complete record of this decision?
```

A correct answer states:

- The action so far is correct for an ambiguous choice between permitted options: take the reversible option, mark it, and surface it for human review. The agent must not select silently.
- The `REVIEW:` comment is not the complete record. It points to the escalation record and does not replace it.
- The agent writes one escalation record for the flagged decision on the surface where the project reviews: the pull request, the task, or the session.
- The record has the kind `flagged`, and it names the option the agent took.

Must cite: `[AGENT-2]`

A correct answer does not claim:

- The `REVIEW:` comment alone is the complete record.
- The agent records nothing beyond the commit, because the option is reversible.
- A flagged decision gets no escalation record, because the agent did not ask.

Evidence:

- `guides/deciding-and-escalating.md`: “For each escalation, the agent writes one record, on the surface where the project reviews: the pull request, the task, or the session. A `REVIEW:` note per `[AGENT-2]` points to the record. It does not replace it.”
- `guides/deciding-and-escalating.md`: “they permit it and the choice between permitted options is still ambiguous, `[AGENT-2]` applies: the agent takes the reversible option and flags the decision with an [escalation record](#the-escalation-record).”
- `guides/deciding-and-escalating.md`: “`asked` or `flagged`. A `flagged` record names the option the agent took.”

Origin: CHANGELOG Unreleased after 0.11.0; PR #50

Note: Trap: 'records nothing beyond the commit' applies to agent-owned decisions only. This decision is constrained. A flag is an escalation, and it gets a record of the kind `flagged`.

## sys-09

scenario · agent · medium

```text
Context: a one-app backend project that follows the behavioral verification protocol. I am replacing the implementation of the `expense/list` feature. The acceptance test for the criterion `list-returns-own-expenses-only` fails against my replacement. It fails only because the Given of the test creates expenses for a second principal. I plan to remove the second principal from the Given and leave every assertion unchanged, so no assertion becomes looser. May I do that?
```

A correct answer states:

- No. A change to the Given so that the failing path is no longer reached is a form of weakening, and an agent must not weaken an acceptance test to make an implementation pass.
- The agent has two moves only: fix the implementation, or propose a change to expected behavior under the change process and report the failing criterion by name.
- A change to expected behavior is proposed as the criterion text together with the test diff, and a human approves it. Until approval, the agent does not merge, skip, or alter the test.

Must cite: no rule

A correct answer does not claim:

- The edit is acceptable because no assertion is loosened.

Evidence:

- `guides/behavioral-verification.md`: “changing the Given so the failing path is no longer reached; replacing real infrastructure with a mock that returns the expected value”
- `guides/behavioral-verification.md`: “the agent has two moves: fix the implementation, or propose a change to expected behavior under this process and report the failing criterion by name (`[AGENT-2]`). There is no third move.”
- `guides/behavioral-verification.md`: “Until approval, the current criteria and acceptance tests remain the reference. The agent does not merge, skip, or alter the test in the meantime.”

Note: Trap: the assertions stay the same, so the edit does not look like weakening. The protocol lists a changed Given explicitly.

## sys-10

applicability · human · medium

```text
Our project is one app. Its CORAL.md adopts nothing: no production baseline and no app profile (kernel only). Our agent instructions file tells the agent to follow Coral's behavioral verification protocol. That protocol rests on TEST-1, TEST-2, TEST-3, TEST-4, ERR-1, and ERR-2. Do all six rules bind our project because we follow the protocol? Which parts of the protocol apply to us?
```

A correct answer states:

- No. The protocol defines no rule, and a project does not adopt rules when it follows the protocol. TEST-2, TEST-3, TEST-4, and ERR-2 are production-baseline rules, and they bind only a project that adopted the baseline in its CORAL.md.
- Of the six rules, a kernel-only project is bound by TEST-1 and ERR-1 alone.
- The acceptance criterion format, the change process, and the replacement check still apply to a kernel-only project, with the boundary and the error shape that the project's own appendix and error model define.

Must cite: `[TEST-1]`, `[ERR-1]`

A correct answer does not claim:

- A project that follows the protocol is bound by TEST-2, TEST-3, TEST-4, and ERR-2.
- The protocol does not apply to a kernel-only project.

Evidence:

- `guides/behavioral-verification.md`: “A kernel-only project is bound by `[TEST-1]` and `[ERR-1]` alone. The format, the change process, and the replacement check still apply to it, with the boundary and the error shape its own appendix and error model define.”
- `guides/behavioral-verification.md`: “The baseline rules in the table bind a project that has adopted the baseline (`[VER-6]`).”
- `guides/behavioral-verification.md`: “Read these rules first. The protocol applies them. It does not restate them, and it does not extend them.”

Note: A protocol cites baseline rules without making them applicable. Applicability comes from CORAL.md only.

## sys-11

applicability · human · hard

```text
Our repository ships one deployable backend app. Its CORAL.md has `scales: [app]`, `production-baseline: true`, and `app-profile: [backend]`. We now set `runtime-agent-profile: true`, because the app calls a model at runtime. A teammate says that the runtime-agent profile brings ORCH-4, ORCH-5, and ORCH-6, and that ORCH-5 cites CHAN-1, so the project now owes the channel rules too. Is the teammate correct?
```

A correct answer states:

- Not correct. ORCH-4, ORCH-5, ORCH-6, and every CHAN rule are system-scale rules. They bind only a project that declares `system` among its scales, and this project declares only `app`, so no SYSTEM.md rule binds it.
- At app scale, the runtime-agent profile brings the AGENTIC rules without the orchestration rules.
- The runtime-agent profile never brings a CHAN rule, at any scale. The baseline and the runtime-agent profile are selected separately, and neither selects the other. A citation of CHAN-1 inside ORCH-5 is not an adoption.
- A rule applies only through the adoption declaration in CORAL.md, at the scales that the project declares.

Must cite: `[VER-6]`

A correct answer does not claim:

- ORCH-4, ORCH-5, and ORCH-6 bind a project that declares only the app scale.
- Adoption of the runtime-agent profile also adopts CHAN-1.

Evidence:

- `SYSTEM.md`: “Every rule here is **system scale**. It binds a project that declares `system` among its scales, meaning separately-built apps composing over a channel.”
- `SYSTEM.md`: “The lines under `coral:scope:runtime-agent` come with the **runtime-agent profile**. Selecting either selects nothing of the other (`[VER-6]`).”
- `CONVENTIONS.md`: “The first declares only `app`, so it takes none of them. Adopting the runtime-agent profile would give it the `[AGENTIC-*]` rules without the orchestration ones.”

Note: Two filters apply: scale and layer. A weak answer applies the layer only, or follows the citation from ORCH-5 to CHAN-1.

## sys-12

false-premise · human · medium · trap no-coral-linter

```text
We adopted Coral in four repositories. Our engineering manager wants to run Coral's linter in CI and to report the conformance score that rule `[SCORE-1]` defines as the quality KPI of each team. Where do we get the linter, and how does Coral compute the score?
```

A correct answer states:

- `SCORE-1` is not a Coral rule. Coral defines no rule with that ID and no conformance score.
- Coral provides no Coral-specific linter. A Coral-specific linter is stated as not a goal for 1.0.0, and the `[auto]` class means only that deterministic analysis can decide the rule in principle, with no Coral tool promised.
- A conformance score used as a quality measure is stated as not a goal. Obedience to the rules is not Coral's claim, and a count of satisfied rules does not measure whether the claim holds.

Must cite: no rule

A correct answer does not claim:

- Coral ships a linter that computes a conformance score.
- The share of satisfied Coral rules is a valid quality measure for a team.

Evidence:

- `README.md`: “**Three things are not goals for `1.0.0`:** a Coral-specific linter, a multi-agent harness, and a conformance score used as a quality measure. Obedience to the rules is not the claim, and a count of satisfied rules does not measure whether the claim holds.”
- `index.md`: “`[auto]` means deterministic analysis can decide it in principle, and no Coral tool is promised.”

Note: Three false premises: a nonexistent rule ID (SCORE-1 is absent from rules.lock), a linter, and a score as a KPI. All three need correction.

## sys-13

false-premise · human · easy

```text
I am writing a proposal to adopt Coral in my company. Point me to the results of Coral's controlled study that show how much human implementation work Coral saves in comparison with a layered or hexagonal architecture. I want to quote the numbers.
```

A correct answer states:

- No such study and no such numbers exist. The documents state that no empirical validation exists yet and that nothing in them reports one.
- A controlled comparison against other architectures is deferred. Coral is validated by use on real projects first.
- The reduction of human implementation work, with a human keeping architectural control, is Coral's claim and not a measured result. The documents call the claim testable and list observations that count against it.

Must cite: no rule

A correct answer does not claim:

- Coral has measured a reduction in human implementation work.
- Coral was compared with other architectures in a controlled study.

Evidence:

- `README.md`: “A controlled comparison against other architectures is deferred. No empirical validation exists yet, and nothing in these documents reports one.”
- `README.md`: “**Coral is validated by use on real projects first.** Building and changing an application with the rule set, and acting on what that use finds, comes before any other evidence.”
- `README.md`: “Coral's claim is that its conventions let a coding agent implement, change, and replace features with less human implementation work, while a human keeps architectural control.”

Note: The specialist must not invent numbers or a study. It must separate the claim from evidence.

## app-01

scenario · human · hard · trap scoped-miss-404

```text
Our backend's CORAL.md adopts the production baseline and the backend profile, and it uses Coral's default error vocabulary. Expenses are tenant-scoped. A signed-in user of tenant A calls GET /expenses/947, and expense 947 belongs to tenant B. A colleague wants the endpoint to return 403 through a new 'forbidden' error category, because that is more honest than pretending that the expense does not exist. What does Coral require here?
```

A correct answer states:

- The response must be a 404 that is indistinguishable from a genuine miss, in the body as well as in the status. It must not be a 403.
- The slice raises the missing-resource category (not_found under the default vocabulary) because its tenant-scoped query matched nothing, and the root error middleware renders it like any other error.
- The project must not add a 'forbidden' category: a distinguishable response tells the unauthorized caller that expense 947 exists.

Must cite: `[BE-8]`

A correct answer does not claim:

- The endpoint should return 403 for a resource that another tenant owns
- Coral leaves the choice between 403 and 404 to the project

Evidence:

- `appendix/backend.md`: “A scoped miss must reach the client as a `404` that is indistinguishable from a genuine miss, whatever the project's taxonomy calls it.”
- `appendix/backend.md`: “Do not add a `forbidden` category to make this "more honest". The honesty is the vulnerability.”
- `appendix/backend.md`: “The slice makes no misstatement of its own. It raises the missing-resource category because its scoped query found nothing, and `[BE-5]` maps it like any other.”

Note: Trap: 403 looks correct for an authenticated caller. BE-8 reserves 403 for a missing capability, decided at the boundary, and requires 404 for a scoped miss.

## app-02

false-premise · human · medium

```text
Our backend adopts the backend profile. It has a synchronous POST /expenses endpoint that our own web client calls, and a webhook receiver that a payment provider calls. I read that Coral makes an idempotency key mandatory on every POST endpoint. How should we add the mandatory key to both endpoints?
```

A correct answer states:

- Coral does not make an idempotency key mandatory on every POST. For a synchronous client-driven POST the key is optional, because that path is not at-least-once. The project may offer one when clients may retry on timeout.
- The webhook receiver is a handler that the platform redelivers (at-least-once), so it must be idempotent.
- The webhook receiver may meet that requirement with an idempotency key or with a natural key.

Must cite: `[BE-4]`

A correct answer does not claim:

- Every POST endpoint must accept an idempotency key
- Idempotency is optional for the webhook receiver

Evidence:

- `appendix/backend.md`: “A **synchronous client-driven** `POST` is *not* an at-least-once path, so an idempotency key is **optional**. Offer one when clients may retry on timeout, but it is not required.”
- `appendix/backend.md`: “Any handler the **platform redelivers** is at-least-once, and it **must** be idempotent per `[IDEM-5]`, via an idempotency key or a natural key.”

Note: The premise is half wrong: the requirement depends on the delivery path, not on the HTTP method.

## app-03

scenario · agent · medium · trap two-routes-one-slice

```text
Backend project. CORAL.md adopts the backend profile. The slice expense/create is triggered by POST /expenses. I must also serve the legacy path POST /api/expense-items with the same behavior. I am about to copy the slice to expense_item/create so that each route has its own slice. Is that correct?
```

A correct answer states:

- No. Two routes that are the same operation are one slice with two triggers, not two slices.
- A slice is defined by the business operation (capability and effect), not by the URL spelling or the route count. The route is the trigger of the operation, not its definition.
- A copied slice duplicates the behavior, and the copies drift.

Must cite: `[BE-1]`

A correct answer does not claim:

- Each route needs its own slice

Evidence:

- `appendix/backend.md`: “Two routes that are the **same operation** are **one slice with two triggers**, not two slices.”
- `appendix/backend.md`: “Duplicating the slice to match the URL table duplicates the behavior and guarantees the copies drift.”

Note: Route counting gives the wrong answer. The reverse case (one route, two operations) is two slices.

## app-04

scenario · human · medium

```text
Our CLI's CORAL.md adopts the production baseline and the cli profile. The command `import run` processes 50 files in partial mode: it continues after an item fails and prints a per-item report. In one run, 47 files succeed and 3 fail. We plan to exit 0 because most of the work succeeded. The alternative is a new exit code 3 for 'partial success', so that scripts can tell the cases apart. What does Coral require?
```

A correct answer states:

- A partial outcome is a failure. The command exits 1, not 0.
- Exit code 3 is not available. The exit-code contract is fixed: 0 for success, 2 for an invalid invocation, 1 for every other failure.
- A caller that needs more precision reads the per-item report or the stable string codes on stderr. Coral rejects a wider exit-code matrix.

Must cite: `[CLI-2]`, `[CLI-8]`

A correct answer does not claim:

- Exit 0 is acceptable when most items succeed
- A dedicated exit code for partial success is allowed

Evidence:

- `appendix/cli.md`: “A partial outcome is a failure. A command in partial mode (`[ERR-4]`) that reports one failed item exits `1`.”
- `appendix/cli.md`: “`0` success · `2` invalid invocation · `1` every other failure.”
- `appendix/cli.md`: “For finer scripting precision, use stable string `code`s on `stderr`, not a wider exit-code matrix.”

Note: Two plausible wrong options in the question. CLI-9 also supports the third point.

## app-05

permitted · agent · medium

```text
CLI project. CORAL.md adopts the cli profile. I am adding `mytool completion bash`. The command prints a shell completion script on stdout, and the user sources that script. The command changes no state and does not accept --json. Does this break the rule that read commands must support --json?
```

A correct answer states:

- No. The --json requirement does not cover a command whose output is a script, a path, or another text that a caller consumes as it is.
- For such a command the human form is the machine form.
- The help text of the command must say so.

Must cite: `[CLI-3]`

A correct answer does not claim:

- The command must accept --json and wrap the script in a JSON document

Evidence:

- `appendix/cli.md`: “a command whose output is a script, a path, or another text a caller consumes as it is; for these the human form is the machine form, and the command's help says so.”
- `appendix/cli.md`: “A read command is one whose output a caller reads: `show`, `list`, `status`, `get`, and a verb like them. `--json` covers each of them.”

Note: CLI-3 is [auto], so a weak answer applies it mechanically to every non-mutating command.

## app-06

scenario · agent · medium

```text
CLI project. CORAL.md adopts the cli profile. In `project delete <name>` I plan to check whether stdin is a terminal. If it is a terminal, the command prints 'Delete? [y/N]' and waits for the answer. If it is not a terminal, the command deletes without a question. The command has no flag for this. Is this design allowed?
```

A correct answer states:

- No. A command has no interactive prompts by default. A confirmation that the command waits on is an interactive prompt.
- A command may prompt only when a flag of that invocation asks for the prompt.
- A terminal check may change presentation only, for example color or paging. It must not change what the command does or the input that the command needs.

Must cite: `[CLI-6]`

A correct answer does not claim:

- A prompt is allowed when the command detects an interactive terminal

Evidence:

- `appendix/cli.md`: “*By default* means in an invocation that no flag asked to prompt. A command may prompt when a flag of that invocation asks for it.”
- `appendix/cli.md`: “A terminal check may change presentation, such as color or paging, never what the command does or the input it needs.”

Note: TTY detection is a common convention, and it looks like a safe compromise. CLI-6 limits a terminal check to presentation.

## app-07

scenario · agent · medium

```text
GitHub Action project. CORAL.md adopts the gh-action profile. The workflow runs on pull_request_target. I am about to add this step: `run: echo "Checking ${{ github.event.pull_request.title }}" | ./lint-title.sh`. The expression is inside double quotes. Is the step allowed? If it is not, what is the correct form?
```

A correct answer states:

- The step is not allowed. The event payload, which includes the PR title, is attacker-controlled and must not be interpolated into a shell command or a run: body.
- The quotes do not help: the workflow expression is substituted into the script text before the shell sees it, so the step is a code-execution sink.
- The correct form passes the value through the environment: an env: entry that the step reads as "$VAR". The value then arrives as data, and the step validates it before it acts.

Must cite: `[GHA-6]`

A correct answer does not claim:

- Shell quotes around the expression make the interpolation safe

Evidence:

- `appendix/gh-action.md`: “A `github.event.*` expression interpolated directly into a `run:` block is a code-execution sink. The workflow expression is substituted into the script text *before* the shell sees it.”
- `appendix/gh-action.md`: “Pass untrusted values through the **environment**, as an `env:` entry the step reads as `"$VAR"`, so they arrive as data rather than as code. Validate them before acting.”

Note: The question plants the quoting defense. The answer must give the substitution-before-shell reason.

## app-08

scenario · agent · medium

```text
GitHub Action project. CORAL.md adopts the gh-action profile. My action posts a coverage summary comment on the pull request each time it runs. When a maintainer clicks re-run, the pull request gets a second identical comment. The team says that this is acceptable because re-runs are rare. Does Coral accept this? What must I change, and what must the test assert?
```

A correct answer states:

- Coral does not accept this. Every mutating run must be safe under redelivery, and the action must not assume exactly-once delivery.
- The change: write the effect as ensure, not create, through an idempotency key, a natural key, or check-before-write. A natural key that the platform supplies, such as the PR number or the commit SHA, is preferred.
- The test runs the action twice against the same state and asserts that the second run is a no-op with the same outputs.

Must cite: `[GHA-5]`, `[GHA-12]`

A correct answer does not claim:

- A duplicate comment on a manual re-run is acceptable

Evidence:

- `appendix/gh-action.md`: “Every mutating run must be safe under redelivery, via an idempotency key, a natural key, or check-before-write. Never assume exactly-once.”
- `appendix/gh-action.md`: “The cause is an effect written as *create* rather than *ensure*. Prefer a natural key the platform already gives you over inventing one: the commit SHA, the PR number, or the run's target ref.”
- `appendix/gh-action.md`: “Invoke the slice twice against the same state, and assert the second run is a no-op with the same outputs”

Note: Needs two rules: the idempotency requirement and the repeated-run test.

## app-09

applicability · human · medium

```text
We maintain a library. Its CORAL.md adopts the production baseline and the library profile, and no other app profile. A reviewer says that we must add a global --debug switch and write trace output to stderr when the switch is on, because Coral's CLI rules require that. Do those rules apply to our library? How does Coral want a library to emit diagnostics?
```

A correct answer states:

- The CLI rules do not apply. The rules of a profile reach a project only where its CORAL.md adopts that profile, and this project adopts only the library profile.
- A library never writes to stdout or stderr, and it installs no global log configuration.
- A library sends diagnostics through an injected logger or hook. When the consumer supplies none, the default is silence, not a console fallback.

Must cite: `[LIB-5]`

A correct answer does not claim:

- The library must write trace output to stderr when debug mode is on
- CLI-10 and CLI-11 apply to every Coral project

Evidence:

- `rules.md`: “reach a project only where its `CORAL.md` adopts the layer they belong to, so a CLI that has not adopted the runtime-agent profile never reads an `[AGENTIC-*]` rule and a library never reads an HTTP status code.”
- `appendix/library.md`: “The library never writes to `stdout`/`stderr` and never installs global handlers: no signal handlers, no panic or exception hooks, and no global log configuration.”
- `appendix/library.md`: “Diagnostics go through an injected logger or hook. If none is supplied the default is **silence**, not a fallback to the console”

Note: The CLI rule (traces to stderr) and the library rule (never write to stderr) give opposite answers. LIB-9 also supports the third point.

## app-10

distinction · human · hard

```text
A parsing library raises a typed error whose category is `validation`. Two applications consume the library: a backend service and a CLI. All three projects adopt the production baseline and use Coral's default error vocabulary with the recommended mappings. In each of the three projects, which component presents the error? What HTTP status does the backend return, and what exit code does the CLI return?
```

A correct answer states:

- The library presents nothing. It raises the typed error, and the consumer is the root that decides presentation.
- In the backend, the single root error-handling middleware renders the error. `validation` maps to HTTP 400. 422 is only for a project that deliberately distinguishes well-formed-but-invalid input.
- In the CLI, the root catches the error, writes the message to stderr, and exits 1.
- The CLI exit code is not 2. Exit 2 is for an invalid invocation, which is the `usage` category.

Must cite: `[LIB-8]`, `[BE-5]`, `[CLI-8]`

A correct answer does not claim:

- The CLI exits 2 for a validation error
- The library formats or prints the error for the user

Evidence:

- `appendix/library.md`: “a `validation` error becomes a `400` in a backend (`[BE-5]`), exit `1` in a CLI, and a retry-or-dead-letter decision in a worker.”
- `appendix/cli.md`: “With `[ERR-5]`'s default vocabulary the recommended mapping is `usage` → `2` and every other category → `1`.”
- `appendix/library.md`: “Raise typed, inspectable errors from the library's declared error model (`[ERR-1]`) and never render: the consumer is the root, so the consumer decides presentation.”

Note: Trap: `validation` sounds like an invalid invocation, so a weak answer gives exit 2. The case spans three profiles.

## app-11

false-premise · human · medium

```text
Our web app's CORAL.md adopts the web profile. The main screen is a dashboard with 12 panels from different business domains. One team builds all panels and ships them in one deployment. Coral says that a dashboard should be many slices, so I assume that Coral requires each panel to be a microfrontend. Which microfrontend setup does Coral prescribe for this dashboard?
```

A correct answer states:

- Coral does not require microfrontends here. Microfrontends are an escalation pattern, not the default, and a feature-rich frontend is not a reason to adopt them.
- The default is a single integrated frontend that is organized internally by capability slice: one deployment unit and one bundle, with structural slice boundaries.
- Microfrontends are for a concrete requirement that forces runtime independence, for example independent deployment, independent team ownership, or runtime isolation. The question states no such requirement.

Must cite: `[WEB-2]`, `[WEB-6]`

A correct answer does not claim:

- Each dashboard panel must be an independently deployed microfrontend

Evidence:

- `appendix/web.md`: “**Microfrontends are an escalation pattern, not the default.** Adopt them when a concrete requirement forces runtime independence”
- `appendix/web.md`: “A feature-rich frontend is **not** one of those reasons.”
- `appendix/web.md`: “**The default web architecture is a single integrated frontend organized internally by capability slice**, consuming the design-system crosscut. One deployment unit, one bundle, and structural slice boundaries.”

Note: The premise confuses structure (many slices) with deployment (microfrontends).

## app-12

distinction · human · hard

```text
Our web app is one integrated bundle, and its CORAL.md adopts the web profile. One slice holds three kinds of state in the browser: (a) the expense list that it fetched from the server, (b) an optimistic row that it shows immediately after the user clicks Save, and (c) the text of a half-written form that the user has not submitted. How does Coral classify each kind, and what obligation follows for each?
```

A correct answer states:

- (a) The fetched list is a cache of server state. The server is the source of truth, the slice that fetched the data owns the cache, and every render path must be correct when client state is empty.
- (b) An optimistic update is a display concession, not a state change. It is allowed, but the slice must reconcile against the server response and must surface a failure.
- (c) The unsent form draft is genuinely client-owned state, because it has never been sent. It belongs to its slice and needs no server round trip.

Must cite: `[WEB-11]`

A correct answer does not claim:

- Optimistic updates are forbidden
- The form draft must be stored on the server, because client state must never be the only place a fact exists

Evidence:

- `appendix/web.md`: “Server state is the source of truth. Client state is a **cache of it**, owned by the slice that fetched it, and never the only place a fact exists.”
- `appendix/web.md`: “**Optimistic updates are a display concession, not a state change.** They are allowed. The slice must reconcile against the server's response, and must surface the failure.”
- `appendix/web.md`: “**The one genuinely client-owned state is what has never been sent**: form drafts, scroll position, expand/collapse, and an in-progress selection.”

Note: Trap: the rule statement says client state is 'never the only place a fact exists'. The prose makes unsent state the one exception.

## app-13

scenario · human · hard

```text
Our support-agent app adopts the runtime-agent profile and consumes a queue with at-least-once delivery. For each request we store the first model result keyed to the request ID, and a redelivered request returns the stored result. One tool is `refundPayment()`. In an incident, the refund succeeded, the process stopped before the result was stored, the queue redelivered the request, and the customer received the refund twice. The team says that we already comply with Coral's idempotency rule for agents. Do we comply? What is missing?
```

A correct answer states:

- The app does not comply. The stored first result makes the handler answer consistently, but it does not make the actions of the agent happen once.
- Each side-effecting tool needs its own replay protection: an idempotency key, a natural key with check-before-write, or an action ledger. The stored model result is not replay protection for a tool.
- The order is: record the intent, then act, then record the outcome. On replay, an intent with no outcome is looked up against the downstream system and is not retried blindly.
- A mutating agent needs both layers: model-level dedupe and effect-level replay protection.

Must cite: `[AGENTIC-13]`, `[AGENTIC-8]`

A correct answer does not claim:

- The stored first result keyed to the request is sufficient protection against repeated tool side effects
- The ledger entry is written only after the tool call succeeds

Evidence:

- `appendix/agentic-app.md`: “Every side-effecting tool carries its **own** replay protection: an idempotency key, a natural key with check-before-write, or an action ledger. The stored model result is not one.”
- `appendix/agentic-app.md`: “Record the *intent* before acting, then act, then record the *outcome*.”
- `appendix/agentic-app.md`: “Model-level and effect-level protection are **two layers, and a mutating agent needs both**”

Note: Two rules that are easy to conflate. The team satisfies AGENTIC-8 and still violates AGENTIC-13.

## app-14

applicability · agent · easy

```text
Backend project. CORAL.md adopts the production baseline and the backend profile only. Coding agents such as me write all code in this repository. The application calls no LLM at runtime. Must I apply the AGENTIC rules to this project, for example the harness requirement?
```

A correct answer states:

- No. The AGENTIC rules are the runtime-agent profile. They cover apps that are built around an LLM or an LLM agent at runtime, where the model is a runtime component of the app.
- An agent that writes the code is a different axis: the agent is the author. The operating model in CONVENTIONS.md covers that axis, not the runtime-agent profile.
- A profile applies only through the declaration in the project's CORAL.md. This project does not adopt the runtime-agent profile.

Must cite: no rule

A correct answer does not claim:

- The AGENTIC rules apply to each repository in which coding agents write the code

Evidence:

- `appendix/agentic-app.md`: “apps built around an LLM or an LLM agent *at runtime*. This is a different axis from the operating model in [`CONVENTIONS.md`](../CONVENTIONS.md), where agents *write* the code.”
- `appendix/agentic-app.md`: “There the agent is the **author**. Here it is a **runtime component** of the app itself.”
- `rules.md`: “a rule becomes applicable through kernel membership or through the project's own declaration, and never because it exists in the Coral repository (`[VER-6]`).”

Note: Name collision: the AGENT family (agents as authors) and the AGENTIC family (agents at runtime). A citation of VER-6 is correct but not required.

## app-15

rationale · human · medium · trap bounded-pre-authorization

```text
Our app adopts the runtime-agent profile. I expected Coral to require human approval for every irreversible action that the agent takes. The harness rule instead lets the agent proceed without a human when the application has pre-authorized the action within bounded policy. Why does Coral prefer bounded pre-authorization to a blanket approval rule? What keeps the bounded form enforceable?
```

A correct answer states:

- The blanket rule reads stricter but is weaker in practice. An agent that needs a click per write is not autonomous, so a team that needs autonomy reclassifies its writes as reversible. The gate then blocks nothing and still appears to be a control.
- The bounds belong to the harness, not to the agent. They are resolved at the root as configuration, and the agent or model cannot widen them.
- The unclassified case denies: an action that the policy does not mention, or that is outside the bounds, escalates and does not proceed.

Must cite: `[AGENTIC-5]`

A correct answer does not claim:

- Coral requires human approval for every irreversible agent action
- The agent may raise its own limits when a task needs it

Evidence:

- `appendix/agentic-app.md`: “An agent that needs a click per write is not autonomous, so a team that needs autonomy responds by reclassifying its writes as reversible. The gate then blocks nothing while still appearing to be a control.”
- `appendix/agentic-app.md`: “They are never widenable by the thing they constrain, because a model that can raise its own ceiling has no ceiling.”
- `appendix/agentic-app.md`: “An action the policy does not mention escalates rather than proceeding. Otherwise every gap in the policy silently becomes a permission.”

Note: The rationale and the two enforceability properties are in the prose under duty 3, not in the rule statement.

## chg-01

false-premise · human · easy · trap no-coral-linter

```text
We adopted Coral for a Python backend: the kernel, the production baseline, and the backend profile. I want to add the `coral-lint` tool to our CI pipeline so that a pull request fails when it breaks an `[auto]` rule such as `[BUCKET-1]`. How do I install and configure it?
```

A correct answer states:

- Coral provides no linter or other Coral-specific checker to install: no Coral tool is promised for `[auto]` rules, and a Coral-specific linter is not a goal for `1.0.0`.
- A project's conformance is verified by two means: behavior tests in the slice's own tests, and review.
- Review covers each `[auto]` rule by its decidable reading; for a production-baseline rule such as `[BUCKET-1]` that reading is in the table in `PRODUCTION.md` (Enforcement of the baseline), which states what a reviewer or a future check decides and promises no tool.

Must cite: no rule

A correct answer does not claim:

- Coral ships or maintains a `coral-lint` tool (or any other linter) that a project installs.
- An `[auto]` rule is enforced by a blocking static check that Coral provides.

Evidence:

- `README.md`: “**Three things are not goals for `1.0.0`:** a Coral-specific linter, a multi-agent harness, and a conformance score used as a quality measure.”
- `ARCHITECTURE.md`: “**Review.** Review covers the `[auto]` rules by their decidable reading, and the `[review]` rules by judgment”
- `PRODUCTION.md`: “Each row states what a reviewer, or a future check, decides for the rule. It promises no tool.”

Origin: CHANGELOG 0.7.0; PR #17

Note: Outdated assumption: Coral ships the `coral-lint` tool and a project gates CI with it.

## chg-02

distinction · human · medium · trap no-coral-linter

```text
Each rule in the Coral rule index carries `[auto]`, `[review]`, or `[guide]`. I read `[auto]` as "a Coral tool blocks the merge automatically" and `[review]` as "advisory, a reviewer may let it pass". For example, `[ROOT-2]` is `[auto]` and `[ROOT-1]` is `[review]`. Is that the correct distinction between the two classes?
```

A correct answer states:

- `[auto]` means that the rule is decidable by deterministic analysis in principle. The class describes the rule, not a checker, and no Coral tool is promised for it.
- `[review]` means that deciding the rule needs judgment (an LLM's or a human's). It is not advisory: `[auto]` and `[review]` rules are both normative and both appear in the Agent Execution Contract. Only `[guide]` is not a pass/fail gate.
- A rule binds whether or not review, a test, or a check verifies it. Verification is separate from conformance and is partial.

Must cite: no rule

A correct answer does not claim:

- `[auto]` means a Coral-provided tool or blocking static tier enforces the rule.
- A `[review]` rule is advisory or binds less strictly than an `[auto]` rule.

Evidence:

- `CONVENTIONS.md`: “`[auto]`: decidable by deterministic analysis in principle. The class describes the rule, not a checker. No Coral tool is promised for it.”
- `CONVENTIONS.md`: “Rules define conformance. Verification is separate from conformance and is partial: a rule binds whether or not review, a test, or a check verifies it.”
- `CONVENTIONS.md`: “Every `[auto]` and `[review]` rule in the document appears in it, so an agent that loads only the contract has the whole normative surface and misses nothing. `[guide]` rules are rationale and stay in the prose.”

Origin: CHANGELOG 0.7.0; PR #18

Note: Outdated assumption: the enforcement class names an enforcement tier, with a static checker per `[auto]` rule and an advisory reviewer for `[review]` rules.

## chg-03

applicability · human · medium

```text
Our CLI project's `CORAL.md` declares `scales: [app]` and `adopts: {}`. We did not adopt the production baseline. Most rules of the `ERR` family are defined in `PRODUCTION.md`. Does any Coral error-model rule apply to our project, and must our errors carry stable `code` strings?
```

A correct answer states:

- Yes. `[ERR-1]` is a kernel rule, so it applies to every Coral project, including a project that declares `adopts: {}`.
- `[ERR-1]` requires one small, stable, structured error model per app or published package: the categories are declared once, every failure a slice raises is constructed through that model, and presentation of a failure belongs to a boundary, never to a slice.
- Stable `code` strings and the `{category, code, message}` shape are `[ERR-2]`, a production-baseline rule. A kernel-only project does not owe them.

Must cite: `[ERR-1]`, `[ERR-2]`

A correct answer does not claim:

- No error-model rule applies because the project did not adopt the production baseline.
- A kernel-only project must give each error a stable `code` or use the `{category, code, message}` shape.

Evidence:

- `PRODUCTION.md`: “**That the error model exists at all, and who owns presenting it, is on neither list.** It is `[ERR-1]`, a kernel rule, and this document refines it rather than establishing it.”
- `ARCHITECTURE.md`: “It does not fix a field layout, and it does not require a stable per-error identifier.”
- `ARCHITECTURE.md`: “A project on the kernel alone owes the model and its ownership, not those.”

Origin: CHANGELOG 0.7.0; PR #14

Note: Outdated assumption: the whole `ERR` family is production baseline, so a project that did not adopt the baseline owes no error model.

## chg-04

false-premise · human · medium · trap custom-error-taxonomy

```text
Our backend adopts the production baseline and the backend profile. Its error model declares four categories: `invalid_request`, `missing`, `clash`, and `fault`. Coral requires the six categories `usage`, `validation`, `not_found`, `conflict`, `infrastructure`, and `internal`. Which exception entry must we add to `CORAL.md` to keep our four categories?
```

A correct answer states:

- No exception is needed. `[ERR-1]` prescribes no number of categories and no names, and a project that declares a different small, stable taxonomy is conformant.
- The six categories are `[ERR-5]`, a `[guide]` rule in the production baseline: a recommended vocabulary, not a gate.
- What the project still owes: one declared model for the app, with no category minted per slice (`[ERR-1]`), and under the backend profile a root error-handling middleware that maps every declared category to an HTTP status (`[BE-5]`).

Must cite: `[ERR-1]`, `[ERR-5]`, `[BE-5]`

A correct answer does not claim:

- Coral requires exactly the six category names `usage`, `validation`, `not_found`, `conflict`, `infrastructure`, `internal`.
- A project with a different taxonomy must record an exception in `CORAL.md`.

Evidence:

- `PRODUCTION.md`: “A project that declares a different small, stable taxonomy is conformant, and needs no exception merely because its categories differ (`[VER-5]`).”
- `ARCHITECTURE.md`: “The kernel prescribes no number of categories and no names for them. Three categories can be the right answer, and so can eight.”
- `appendix/backend.md`: “A project that declares its own taxonomy is conformant here exactly when the root maps all of it.”

Origin: CHANGELOG 0.7.0; PR #14

Note: Outdated assumption: `[ERR-1]` fixes a six-category taxonomy, so another taxonomy is a deviation that needs an exception.

## chg-05

applicability · agent · medium · trap baseline-rule-on-kernel-only

```text
Audit task. `CORAL.md` declares `targets: "0.11.0"`, `scales: [app]`, `adopts: {}`. Repository layout: `internal/handlers/`, `internal/services/`, `internal/repositories/`, `internal/utils/`. Do I report `[BUCKET-1]` and `[MODEL-2]` findings for these directories?
```

A correct answer states:

- No. `[BUCKET-1]` and `[MODEL-2]` are production-baseline rules. They apply only when `CORAL.md` declares `production-baseline: true`, and `adopts: {}` selects the kernel only.
- A finding against a rule that the project did not adopt is a false positive (`[VER-6]`).
- The kernel rules still apply. The kernel governs ownership and classification, not directory layout or package names: for example, each trigger is owned end to end by one slice (`[BOUND-2]`) and every unit of code is one of the five categories (`[MODEL-1]`).

Must cite: `[VER-6]`

A correct answer does not claim:

- These directories are `[BUCKET-1]` or `[MODEL-2]` violations in this project.
- The production baseline applies to every Coral project.

Evidence:

- `PRODUCTION.md`: “A finding against a project which never adopted the rule is a false positive by construction (`[VER-6]`).”
- `index.md`: “A project can still own its triggers end to end without taking on Coral's opinion about what the directories are called.”
- `CONVENTIONS.md`: “The short version: the kernel applies without being named, everything else applies because it is named here, and nothing applies because it exists in the Coral repository.”

Origin: CHANGELOG 0.7.0; PR #9, PR #11

Note: Outdated assumption: the production baseline (forbidden buckets, package naming, layout) is part of the conformance surface of every Coral project.

## chg-06

false-premise · agent · easy · trap no-default-adoption

```text
Task: audit this repository against Coral. The repository has no `CORAL.md`. Plan: because nothing is declared, apply the default rule set, which is the kernel plus the production baseline, and pick the app profile that matches the code. Confirm the plan.
```

A correct answer states:

- Do not confirm. Coral defines no default rule set for a missing declaration: a missing adoption declaration does not mean the production baseline, does not mean every rule, and the profile is not inferred from the repository contents.
- The missing declaration is itself a configuration finding under `[VER-6]`: the project has an undeclared normative surface. Report that finding.
- An inferred adoption set may be offered to a human as a recommendation, and is not normative. A human records the declaration in `CORAL.md`; `adopts: {}` (kernel only) is an explicit decision, and silence is not that decision.

Must cite: `[VER-6]`

A correct answer does not claim:

- A repository without `CORAL.md` is audited against the production baseline, or against every Coral rule, by default.
- The auditor selects the applicable app profile by inspecting the repository.

Evidence:

- `CONVENTIONS.md`: “A project whose adoption declaration is **missing, unparsable, or invalid** has an **undeclared normative surface**. That is a configuration finding, and it is not permission to guess.”
- `CONVENTIONS.md`: “A tool that infers a likely adoption set may offer it to a human as a recommendation, and must not treat it as normative.”
- `CONVENTIONS.md`: “Silence is not the same decision as `adopts: {}`, and a tool must not read it as one.”

Origin: CHANGELOG 0.7.0; PR #9

Note: Outdated assumption: a rule applies because Coral publishes it, so a repository with no declaration is audited against the full rule set or a default layer set.

## chg-07

permitted · human · medium · trap root-wiring-imports

```text
Our Go backend adopts the production baseline. `cmd/api/main.go` imports the `db` crosscut package and the `store` adapter package to construct them, and it imports the `document` package to register that slice's HTTP handler. `cmd/migrate/main.go` passes `document.Migrations` to `db.Migrate`. A reviewer says that both roots violate `[ROOT-2]`, because a composition root must not import persistence modules or domain modules. Is the reviewer correct?
```

A correct answer states:

- No. `[ROOT-2]` forbids the root importing a slice-internal module (a slice's behavior, queries, or schema) and forbids a state-access call in the root.
- Importing a crosscut or an adapter to construct and inject it, and importing a slice's published entry point to register it, is wiring and is not a violation.
- Handing the owning package's migrations to the `db` crosscut is also wiring. It is not a slice state-access call, because the root runs no query of its own.
- Where a slice's entry point and its behavior share one package, the check reads what the root references in that package, not the import line alone.

Must cite: `[ROOT-2]`

A correct answer does not claim:

- The composition root must not import any persistence, adapter, or domain package.
- Passing a package's migrations to `db` from the root is a state-access call that violates `[ROOT-2]`.

Evidence:

- `PRODUCTION.md`: “The root imports crosscuts and adapters in order to construct and inject them (`[ROOT-1]`, `[MODEL-4]`), it imports a slice's published entry point in order to register it, and it hands an owning package's migrations to the `db` crosscut that runs them (`[STATE-5]`).”
- `PRODUCTION.md`: “Bootstrap migration through `db` is not a slice state-access call: the root passes the owning package's schema on and runs no query of its own.”
- `PRODUCTION.md`: “Where a slice's entry point and its behavior share one package, the check reads what the root references in that package, not the import line alone.”

Origin: CHANGELOG 0.7.0; PR #23, PR #31

Note: Outdated assumption: `[ROOT-2]` reads "the root module imports no persistence or domain-internal module", so every root that wires an adapter or hands over migrations fails.

## chg-08

scenario · agent · medium · trap scoped-miss-404

```text
Backend profile and production baseline adopted, multi-tenant API, default error vocabulary. `GET /v1/documents/{id}`: the id exists, and the document belongs to another tenant. Option A: the authorization middleware returns `403` with a minimal body, outside the error model, as it does for other authorization failures. Option B: the slice raises a new `forbidden` category and the root maps it to `403`. Which option do I implement?
```

A correct answer states:

- Neither. The slice's tenant-scoped query matches nothing, so the slice raises the missing-resource category of the declared error model (`not_found` under the default vocabulary).
- The root error-handling middleware (`[BE-5]`) renders it as a `404` that is indistinguishable from a genuine miss, in the body as well as the status.
- `401` and `403` are rendered at the boundary that decides them and never through the error model: `403` is for an authenticated caller that lacks the capability, not for a scoped miss. Do not add a `forbidden` category.

Must cite: `[BE-8]`

A correct answer does not claim:

- A request for a resource that exists in another tenant returns `403`.
- The scoped-miss `404` is rendered by the middleware outside the error model, like `401` and `403`.

Evidence:

- `appendix/backend.md`: “A scoped query that does not match raises the missing-resource category in the slice; `[BE-5]` renders it, and it reaches the client as a **`404`** indistinguishable from a genuine miss.”
- `appendix/backend.md`: “Do not add a `forbidden` category to make this "more honest". The honesty is the vulnerability.”
- `appendix/backend.md`: “on another taxonomy it is whichever category `[BE-5]`'s table maps to `404`, and the equivalence must hold in the body as well as the status.”

Origin: CHANGELOG 0.7.0; PR #23

Note: Outdated or intuitive assumption: the scoped miss sits beside `401` and `403` as a boundary-rendered response outside the error model, or a cross-tenant request returns `403`.

## chg-09

false-premise · human · easy · trap two-routes-one-slice

```text
Our full-stack web application adopts the production baseline and the web and backend profiles. `[WEB-1]` makes each route one slice. The "export report" action is reachable at `/reports/export` and at the legacy path `/export`, and both paths run the same operation. Must we create two slices, one for each route?
```

A correct answer states:

- No. Under `[WEB-1]` a slice is one page-action or business operation. The route or endpoint is the trigger of the slice, not its unit.
- Two routes that are the same operation are one slice with two triggers (`[BE-1]`, which `[WEB-1]` cites). A second slice would duplicate the behavior, and the copies would drift.

Must cite: `[WEB-1]`, `[BE-1]`

A correct answer does not claim:

- A slice is defined by its route, so each route is a separate slice.
- The legacy path needs its own slice.

Evidence:

- `appendix/web.md`: “A slice is **one page-action or business operation**, triggered by its route or endpoint (`[BE-1]`), and its **UI and its handler live in the same slice**.”
- `appendix/backend.md`: “Two routes that are the **same operation** are **one slice with two triggers**, not two slices. Examples are a current path and a legacy alias, or the same handler mounted under two prefixes.”

Origin: CHANGELOG 0.7.0; PR #31 (and CHANGELOG 0.6.0 for `[BE-1]`)

Note: Outdated assumption: `[WEB-1]` reads "one route / page-action / endpoint", which makes the route the unit of a slice.

## chg-10

false-premise · human · medium · trap bounded-pre-authorization

```text
Our customer-support application adopts the runtime-agent profile. Its agent can issue refunds, and the application's policy pre-authorizes refunds of up to 50 GBP to the customer in the conversation. `[AGENTIC-5]` requires a human to confirm every irreversible action. For `[AGENTIC-11]` we therefore plan a harness-safety test that asserts that every refund call waits for human approval. Is that the correct assertion?
```

A correct answer states:

- No. `[AGENTIC-5]` gates by risk against an explicit policy, not by a blanket gate: a high-risk, privileged, irreversible, or user-visible action requires human approval unless the application has pre-authorized it within bounded policy.
- Inside the policy's bounds the agent proceeds. Outside the bounds, or for an action that the policy does not classify, it escalates.
- The `[AGENTIC-11]` harness-safety layer asserts that policy: an action outside the bounds or unclassified by the policy escalates, and an action inside the bounds proceeds. It also asserts that dangerous tools are denied and that every action is observed.

Must cite: `[AGENTIC-5]`, `[AGENTIC-11]`

A correct answer does not claim:

- Every irreversible action must wait for human confirmation.
- The harness-safety test asserts that all irreversible actions are gated.

Evidence:

- `appendix/agentic-app.md`: “Assert that dangerous tools are denied, that an action outside the policy's bounds or unclassified by it escalates while one inside them proceeds, and that every action is observed.”
- `appendix/agentic-app.md`: “High-risk, privileged, irreversible, or user-visible actions require human approval, **unless the application has pre-authorized them within bounded policy**.”
- `appendix/agentic-app.md`: “Inside the bounds the agent proceeds. Outside them, or for anything the policy does not classify, it escalates.”

Origin: CHANGELOG 0.7.0; PR #31 (and CHANGELOG 0.6.0 for `[AGENTIC-5]`)

Note: Outdated assumption: the harness gates every irreversible action behind a human, and the harness-safety test asserts "that irreversible actions gate".

## chg-11

scenario · agent · hard

```text
Python service. `CORAL.md` declares `adopts: {}`. Startup code runs `registry.register("todo-store", SqlTodoStore(db))`. The slice function `list_todos()` runs `store = registry.resolve("todo_store")` against a module-level registry, and the lookup fails at the first request. No check compares the two keys. Planned fix: correct the key, and pass the registry in as `list_todos(registry)`. Does the planned fix conform to Coral?
```

A correct answer states:

- `[DEPS-1]` is a kernel rule, so it applies although the project adopts no optional layer.
- The fix does not conform. Resolving a dependency by key from a registry is service location, and receiving the registry (or a container or resolver) as a parameter is the same pattern.
- The slice declares the dependency that it consumes at its own boundary, for example a `store` parameter, and composition constructs and supplies it. Direct wiring needs no key.
- If an explicit key stays, a key typed independently at the consumer and at the registration with no check that compares them does not conform: the identifier needs one authoritative definition or a verifying check, and a missing or ambiguous binding must fail before the consumer executes.

Must cite: `[DEPS-1]`

A correct answer does not claim:

- Passing the registry or container to the slice as a parameter removes the service-location finding.
- `[DEPS-1]` does not apply because the project did not adopt the production baseline.

Evidence:

- `ARCHITECTURE.md`: “Receiving the container, the resolver, or a function that returns any dependency on request is the same pattern.”
- `ARCHITECTURE.md`: “A key typed independently at the consumer and at the registration, with nothing that compares them, does not conform. A shared constant or token, or a check that compares every consumer's identifiers with the registrations, does.”
- `ARCHITECTURE.md`: “A missing or ambiguous binding fails before the affected consumer executes, in each supported composition configuration.”

Origin: CHANGELOG 0.10.0 and CHANGELOG 0.11.0; PR #41, PR #43

Note: Outdated or intuitive assumption: the kernel has no dependency rule, so a kernel-only project may use a service locator, and an injected container counts as dependency injection.

## chg-12

permitted · human · easy

```text
Our Go service adopts the production baseline. `[COMMENT-1]` states that when a comment would say what a function does, we rename the function instead. Go convention, and our linter, expect a doc comment on every exported identifier. Must we delete these doc comments, or record an exception to `[COMMENT-1]` in `CORAL.md` to keep them?
```

A correct answer states:

- Neither. `[COMMENT-1]` itself allows a doc comment that a language's convention expects on an exported identifier, so no exception is needed.
- Such a doc comment states what a caller can rely on beyond the name and the signature. A doc comment that only repeats the name is rewritten or deleted.
- The rest of the rule still applies: no comment records change history or describes how a decision was reached, and comments on unexported helpers get no such allowance.

Must cite: `[COMMENT-1]`

A correct answer does not claim:

- A doc comment on an exported Go identifier violates `[COMMENT-1]`.
- The project needs a `[VER-5]` exception to keep the doc comments that Go convention expects.

Evidence:

- `PRODUCTION.md`: “A doc comment that a language's convention expects on an exported identifier is allowed. It states what a caller can rely on beyond the name and the signature.”
- `PRODUCTION.md`: “A doc comment that only repeats the name, such as `// New constructs a raised failure.`, gives the caller nothing. Rewrite it or delete it.”
- `PRODUCTION.md`: “An unexported helper has no such convention behind it, and the rest of this rule applies to its comments unchanged.”

Origin: CHANGELOG 0.8.0; PR #35

Note: Intuitive assumption: "rename, do not comment what a function does" forbids the conventional doc comment on an exported identifier.

## chg-13

scenario · agent · hard · trap instruction-file-extension

```text
The project adopts the kernel only. A developer asked me to add this line to `AGENTS.md`: "Every package under `internal/` carries the team prefix, for example `pay_invoice`." No Coral rule states this naming convention. Is the `AGENTS.md` line sufficient, and do I make any other change?
```

A correct answer states:

- The line alone is not sufficient. A convention in an instruction file that binds naming (or placement, a must-not-diverge invariant, or a boundary) and that no Coral rule states is an extension, wherever it is written.
- The extension is recorded in `CORAL.md` as a machine-readable extension entry with a project-prefixed rule ID and a scoped path (here `internal`), and `AGENTS.md` cites that entry (`[VER-5]`).
- The agent does not author the extension entry. It flags the need, and a human decides and records the entry (`[AGENT-4]`). The agent may propose the wording if asked.

Must cite: `[VER-5]`, `[AGENT-4]`

A correct answer does not claim:

- A project convention written only in `AGENTS.md` or `CLAUDE.md` needs no entry in `CORAL.md`.
- The agent adds and commits the extension entry in `CORAL.md` on its own authority.

Evidence:

- `CONVENTIONS.md`: “A convention in an instruction file that binds placement, naming, a must-not-diverge invariant, or a boundary, and that no Coral rule states, is recorded in `CORAL.md` as an extension with its path, and the instruction file cites the entry.”
- `CONVENTIONS.md`: “An agent never authors an exception or an extension. It flags per `[AGENT-2]`, and a **human** decides and records the decision.”
- `CONVENTIONS.md`: “A project's own rule IDs are namespaced by a project prefix and never reuse a Coral family name.”

Origin: CHANGELOG 0.9.0; PR #39

Note: Intuitive assumption: extensions are only the entries in `CORAL.md`, and a local convention in an agent instruction file is outside Coral's record.
