# Changelog

Every change to the Coral rule set, recorded per rule ID, so a version diff answers the one question a
consuming project asks: **which rules must I now satisfy that I did not before?**

Versioning is governed by `[VER-2]`:

| Change | Bump |
|---|---|
| a rule **added**, or **tightened** | **major**, because code that conformed can stop conforming |
| a rule **retired** | **major**, because it invalidates citations in project `CORAL.md` files |
| a rule **loosened** or **clarified**, a new appendix, or a new `[guide]` rule | minor |
| prose that leaves conformance unchanged | patch |

Adding a rule is breaking because a rule is a **constraint**. It is closer to adding a required field
than to adding an API endpoint.

**Coral is currently in `0.y.z`**, semver's major-version-zero phase. The rule set is not yet stable, so
a change that *would* be major bumps the **minor** instead. Rules are still arriving in batches while the
appendices are filled, and spending a major per batch would put Coral at version 6 with nothing stable to
show for it. The `1.0.0` condition is stated once, under `[VER-2]` in
[`CONVENTIONS.md`](./CONVENTIONS.md#versioning-and-local-deviations).

Rule IDs are append-only (`[VER-1]`): never renumbered, never recycled, never removed. `rules.lock` is the
checked-in record of every published ID and its enforcement class, and the build fails on any drift
between it and the documents. Regenerate with `npm run rules:lock` and record the change here.

A project states the version it targets in its `CORAL.md` (`[VER-3]`), and how much of that version it
adopts (`[VER-6]`). Upgrading is a deliberate act. Read the entries between your target and the new
version, satisfy the added rules **in the layers you have adopted**, run the
[conflict check](https://github.com/throw-if-null/coral/blob/main/README.md#start-a-project) again, and
re-audit.

**The Unreleased section below is not a release.** `VERSION` holds the latest **released** (cut) Coral,
and its GitHub Release publishes it. The **working** version identifies the rule set these documents
currently describe: the version the heading beneath names, or `VERSION` with the development suffix,
such as `0.11.0+unreleased`, when entries sit under a bare heading. An empty bare heading states that
the working version is `VERSION`. A rule under Unreleased is not in any release, and a project
pinning `VERSION` does not owe it yet. A project pins a published release. A project that generates its
contract from `main` targets the working version and owes the rules under Unreleased in the layers it
adopts.

---

## Unreleased

**The decision and escalation protocol records a flagged decision and names who raised a decision.
Patch-level: `guides/deciding-and-escalating.md` defines no rule. No rule was added, tightened, loosened,
or retired, and no ID or enforcement class moved.**

An escalation is asked or flagged. The agent asks when a decision is human-owned. It flags under
`[AGENT-2]` when a constrained decision has more than one permitted option, and the protocol now states
that a flagged decision gets an escalation record. The record gains a **Kind** field, `asked` or
`flagged`. The project decision log gains a **Raised by** field: `agent` with a reference to the
escalation record, or `human`. A review reports the kind of each escalation with its classification.
`rules.lock` and `rules.md` are unchanged.

## 0.11.0 — 2026-11-21

**Dependency wiring is deterministic, unambiguous, and verified.** One kernel rule is **tightened**,
`[DEPS-1]`. Under `[VER-2]` the batch is **major**, and the `0.y.z` clause cuts it as a **minor**. No rule
was added or retired, no enforcement class changed, and `rules.lock` stays at 182 rules.

**`[DEPS-1]`: dependency wiring is deterministic, unambiguous, and verified. Tightened, major under
`[VER-2]`.**

`ARCHITECTURE.md` § 9 adds a fifth part to `[DEPS-1]`, deterministic, verified binding, and states it in
the contract line. The enforcement class stays `[review]`, and `rules.lock` is unchanged. Identity and
compatibility are separate checks. Parameter names and other language-native declarations identify a
dependency, and composition may map those names to providers when the mapping is verified. Direct wiring
needs no identifier, registry, or token. The rest of § 9 is consolidated without a change in meaning, and
its examples now show direct wiring, verified name-based wiring, and drifting keys.

`CONVENTIONS.md` adds drift prevention and self-verification to the properties `[DEPS-1]` defends, and
its composition-root row names verified binding. The adherence records this repository resolves target
`0.11.0`.

**What you must now satisfy:** each of these is a finding:

- an explicit wiring identifier, such as a key or a token, that can diverge from its registration without
  a check reporting it;
- a provider chosen by registration order, scan order, or which providers are present;
- a missing or ambiguous binding that a supported composition configuration reports only when the
  consumer executes;
- an incompatible binding that is not reported before execution where reliable compatibility
  verification is available.

**Releases are published from tags, and a project pins one.** No rule changes. `README.md` § "Start a
project" states the consumer lifecycle: select a release, set `targets`, check out the release tag,
generate and commit `CORAL-CONTRACT.md`, and verify it in CI against the pinned release. The
agent-instructions snippet loads the decision protocol and the behavioral verification protocol from the
release tag, not from the site, which follows `main`. A project that copied the snippet changes those two
URLs to the tag of its target. `examples/go-api-slice/AGENTS.md` follows the snippet.

`README.md` § "Releasing Coral" states the release process. The maintainer runs the prepare release
workflow with a version, and it opens a release PR that `npm run release:prepare` prepared. Merging that
PR runs the release workflow, which verifies and tests the merge commit, creates the annotated tag on
it, and publishes the GitHub Release. The release notes are the changelog section. `VERSION` names the
latest cut version, and the GitHub Release publishes it. Entries under a bare `## Unreleased` give the
working rule set the development identity `<VERSION>+unreleased`, so a contract generated from `main`
never names a published version, and `targets` accepts that identity. `yaml` moves to `dependencies`, so
`npm ci --omit=dev` installs everything the generator needs.

## 0.10.0 — 2026-11-21

**A unit of code receives only the dependencies and configuration values it consumes.** One kernel rule
is **added**, `[DEPS-1]`. Under `[VER-2]` the batch is **major**, and the `0.y.z` clause cuts it as a
**minor**. No rule was retired, no enforcement class changed, `rules.lock` goes from 181 to 182 rules, and
the kernel goes from 11 to 12 rules.

**`[DEPS-1]` `[review]` is added to the kernel: a unit of code receives only the dependencies and
configuration values it consumes. Major under `[VER-2]`: a rule is added.**

`[DEPS-1]` is defined in `ARCHITECTURE.md` § 9 and listed in its Agent Execution Contract. The consumer
declares its dependencies at its own boundary, and composition constructs and supplies them. No
application-wide container or configuration object is passed to a consumer that uses only part of it.
No consumer obtains a dependency through service location: by key, by type, or by attribute, from a
container, a registry, an application context, a settings object, or a resolution API. The rule applies
recursively to what a dependency exposes. The unit of exposure is a concern, not an operation, so a
dependency that owns one concern may be passed whole. The rule requires no interface, protocol, factory,
wrapper, container, dependency-injection framework, or `di` module. Shared wiring in a module of its own
is part of the composition root under `[MODEL-1]`, not a crosscut. Importing a pure module is not
receiving a dependency. Injection of stateful crosscuts stays `[XCUT-3]`, and reading the process
environment stays `[CONFIG-2]`; both remain production baseline.

`CONVENTIONS.md` adds `[DEPS-1]` to the kernel block, mapped to bounded context and reviewability, and
states its membership against the four tests. `[MODEL-4]`, `[XCUT-3]`, `[CONFIG-1]` and `[COMPOSE-2]` are
listed as its baseline refinements, and `[CONFIG-2]` as the decidable check for one part of it. Their
texts are unchanged. Their commentary in `PRODUCTION.md` cites `[DEPS-1]`, and `[CONFIG-1]`'s commentary
states that the root passes each slice its own settings rather than the whole configuration object. The
canonical slice in `CONVENTIONS.md` states that its `deps` holds exactly the three crosscuts it uses.

**What you must now satisfy:** in every Coral project, a unit of code that receives an application-wide
dependency object or configuration object and uses only part of it is a finding. So is a unit that
resolves a dependency from a container, registry, application context, or resolution API, or that
receives one of those to resolve from.

The adherence records this repository resolves target `0.10.0`: the worked example in `CONVENTIONS.md`,
`templates/CORAL.md`, and `examples/go-api-slice/CORAL.md`. The example project's generated
`CORAL-CONTRACT.md` lists `[DEPS-1]`; its code already conforms. The audit skill lists `[DEPS-1]` among
the kernel rules a repository is audited against.

## 0.9.0 — 2026-11-19

**Rules that Coral's first command-line project found silent or ambiguous now state their reading.**
Thirteen rules are **tightened**, `[ERR-3]` is **loosened**, and four rules are **clarified**. Under
`[VER-2]` the batch is **major**, and the `0.y.z` clause cuts it as a **minor**. No rule was added or
retired, no enforcement class changed, and `rules.lock` stays at 181 rules.

Most of the texts are in the CLI profile and the production baseline. They define a read command, an
interactive prompt, and a command that hands the terminal to another program. They fix the exit code of
a signal and of a partial outcome, require the debug flag, and give each `[auto]` CLI rule a decidable
reading. They treat an external tool and a file-backed store as state, and bind runtime context the way
configuration binds. A full-screen view is the presentation boundary while it runs, so `[ERR-3]`'s first
sentence names such a surface beside the root. Two kernel rules are tightened: an instruction-file
convention that no Coral rule states is an extension (`[VER-5]`), and a fake terminal or multiplexer is
a mock (`[TEST-1]`). `templates/CORAL.md` ends at its YAML block. The adherence records this repository
resolves target `0.9.0`: the worked example in `CONVENTIONS.md`, `templates/CORAL.md`, and
`examples/go-api-slice/CORAL.md`.

**`[VER-5]`: a convention in an instruction file is an extension when no Coral rule states it.
Tightened, major under `[VER-2]`.**

`CONVENTIONS.md` § "Three kinds of divergence" states that a local rule is an extension wherever it is
written. A convention in an instruction file, such as `AGENTS.md` or `CLAUDE.md`, that binds placement,
naming, a must-not-diverge invariant, or a boundary, and that no Coral rule states, is recorded in
`CORAL.md` as an extension with its path. The instruction file cites the entry. A convention that applies
a Coral rule is not an extension, and the instruction file names the rule it applies. The enforcement
class stays `[auto]`, and `rules.lock` is unchanged.

**What you must now satisfy:** each such convention in an instruction file has an extension entry in
`CORAL.md`, and the instruction file cites the entry.

**`[TEST-1]`: for a command that drives a terminal or a multiplexer, realistic temporary infrastructure
is the real program in an isolated instance. Tightened, major under `[VER-2]`.**

`ARCHITECTURE.md` under `[TEST-1]` names the isolated instance: a multiplexer server on a private socket
(`tmux -L <name>`), a pseudo-terminal the test writes keys to and reads the screen from, and a temporary
home and data directory. A fake that answers the calls the code makes is the mock the rule excludes.
`appendix/cli.md` § "Testing mechanics" links to it. The enforcement class stays `[review]`, and
`rules.lock` is unchanged.

**What you must now satisfy:** a test of terminal or multiplexer code runs the real program in an
isolated instance. A fake terminal or a fake multiplexer is a finding.

**`[MODEL-4]`: an external tool that a command drives through a subprocess is state, with one crosscut
for its invocation contract, and a port in Python is a `typing.Protocol`. Tightened, major under
`[VER-2]`.**

`PRODUCTION.md` under `[MODEL-4]` states that a tool such as git or tmux is state. Its invocation
contract is the `db` analogue: one crosscut named for the tool, which runs it with the environment, the
locale, the timeouts, and the output formats the app relies on, and which holds no knowledge of the app's
domain. A query of the tool's state belongs to that crosscut when its parsing carries an invariant the
slices must not diverge on, and to the slice otherwise (`[STATE-1]`). The crosscut is not an adapter,
because no slice declares a port for it. A port that a slice declares in Python is a `typing.Protocol`
that lists the operations the slice uses. `appendix/cli.md` § "State / effects" links to the text. The
enforcement class stays `[review]`, and `rules.lock` is unchanged.

**What you must now satisfy:** in a project that adopts the production baseline, a tool query whose
parsing carries a must-not-diverge invariant is in the tool's crosscut, and a port in Python is a
`typing.Protocol`, not an abstract base class.

**`[STATE-5]`: a file-backed store follows the split of a table, and files another program owns are not
the app's state. Tightened, major under `[VER-2]`.**

`PRODUCTION.md` § 11 adds two paragraphs to `[STATE-5]`. In a file-backed store the record format is the
schema, and its parse and serialize functions are defined once in the owning package. Write mechanics
that must not diverge, such as an exclusive create, or a write through a temporary file and an atomic
rename, are one precisely named crosscut with no knowledge of any record, the `db` crosscut's analogue.
Listing the files, reading them, and interpreting the records are queries in the slice that needs them
(`[STATE-1]`). A file or database that another program owns, and that the app only reads, has no owning
package, and its format is not the app's contract. The reads are queries, or one crosscut when their
parsing carries a must-not-diverge invariant (`[XCUT-1]`). The app validates what it reads there at the
boundary (`[TRUST-1]`), and the trust statement names the program (`[TRUST-2]`). The enforcement class
stays `[review]`, and `rules.lock` is unchanged.

**What you must now satisfy:** a record format's parse and serialize functions are defined once, shared
write mechanics are one crosscut, and the trust statement names each program whose files the app reads.

**`[COMPOSE-1]`: a published capability is a surface its owner names as published. Tightened, major
under `[VER-2]`.**

`PRODUCTION.md` § 9 states the reading for Python. A published capability is a module the owning package
keeps for the purpose, or the names its `__init__.py` exports. A public name inside a slice's module is
not published by its spelling alone. A consumer in another package imports the published module and
nothing else from that package. `[COMPOSE-1]` is a kernel rule and this reading is in the production
baseline, so a project that does not adopt the baseline does not load it. The enforcement class stays
`[review]`, and `rules.lock` is unchanged.

**What you must now satisfy:** in a Python project that adopts the production baseline, a consumer in
another package imports only the owner's published module or the names its `__init__.py` exports.

**`[CONFIG-2]`: runtime context binds as configuration does. Tightened, major under `[VER-2]`.**

`PRODUCTION.md` under `[CONFIG-2]` defines runtime context: what the process reads about where it runs,
such as the terminal, the multiplexer, the editor the user chose, and the home and data directories. It
is not configuration, and it binds the same way. A crosscut that owns the concern reads it at
construction, the root constructs that crosscut once and injects it, and a test constructs it with its own
values. A slice that reads it directly breaks the rule. A crosscut other than config reads the environment
only for the value it owns. `appendix/cli.md` § Configuration names runtime context beside
configuration. The enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**What you must now satisfy:** a slice gets runtime context, such as whether a terminal is attached, only
from an injected crosscut. A crosscut other than config reads only the environment value it owns, and
reads it at construction.

**`[ERR-2]`: a declared model has at least two categories, and an exception that stays inside the
package is control flow. Tightened, major under `[VER-2]`.**

`PRODUCTION.md` under `[ERR-2]` states that a declared model has at least two categories, because the
boundary that presents it must tell a wrong invocation from every other failure. An exception type that
carries only a message is not a declared model. The rule binds a failure that leaves the slice. An
exception that a slice raises and catches inside its own package, to end a branch early, is control flow
and may be any type. A test that sees it at the boundary has found a defect. The decidable-reading row
states the same scope. The enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**What you must now satisfy:** a project whose error model is one exception type that carries only a
message declares a model with at least two categories. A control-flow exception is not a finding.

**`[BOUND-3]`: a full-screen view in a CLI is one command, and it is the presentation boundary while it
runs. Tightened, major under `[VER-2]`.**

`appendix/cli.md` § Boundary states the form. The command's boundary is the invocation, its contract is
the exit code and `stderr` when it ends, and `--json` does not apply (`[CLI-3]`). A key binding inside the
view is not a trigger of a new slice. A binding that mutates calls the published capability of the slice
that owns the mutation. While the view runs, it renders the error model's category and code in its own
surface, and the root renders what leaves the view (`[ERR-3]`). A refresh timer inside the view is not a
scheduled trigger (`[BOUND-5]`). The enforcement class stays `[review]`, and `rules.lock` is unchanged.

**What you must now satisfy:** in a project that adopts the CLI profile, a key binding that mutates calls
the owning slice's published capability, and the view renders an error's category and code.

**`[CLI-2]`: a partial outcome is a failure and exits `1`. Tightened, major under `[VER-2]`.**

`appendix/cli.md` under `[CLI-2]` states that a command in partial mode (`[ERR-4]`) that reports one
failed item exits `1`. The per-item report says which items failed. A caller that continues on a partial
failure reads the report, not the exit code. The enforcement class stays `[review]`, and `rules.lock` is
unchanged.

**What you must now satisfy:** a command in partial mode that reports a failed item exits `1`. Exit `0`
with a per-item report is a finding.

**`[CLI-3]`: a read command is defined, three kinds of command are outside `--json`, and the rule has a
decidable reading. Tightened, major under `[VER-2]`.**

`appendix/cli.md` under `[CLI-3]` defines a read command as one whose output a caller reads: `show`,
`list`, `status`, `get`, and a verb like them. `--json` does not cover a command that opens a full-screen
view, a command that hands the terminal to another program, or a command whose output is a script, a
path, or another text a caller consumes as it is. For these the human form is the machine form, and the
command's help says so. A read that also fetches is a read for this rule and names the fetch
(`[IDEM-1]`). Decidable reading: every read command's parser accepts `--json`, and with it `stdout` holds
one JSON document and nothing else. `examples/cli-slice.md` declares `--json` on each command's parser.
The enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**What you must now satisfy:** a read that also fetches supports `--json` and names the fetch. The help
of an excluded command says that its human form is its machine form. The parser of each read command
accepts `--json`, and the output is one JSON document.

**`[CLI-6]`: an interactive prompt is defined, and a terminal check does not decide whether a command
prompts. Tightened, major under `[VER-2]`.**

`appendix/cli.md` under `[CLI-6]` defines an interactive prompt as a read from the terminal that the
command waits on before it continues: a confirmation, a choice, a question. *By default* means in an
invocation that no flag asked to prompt. A command may prompt when a flag of that invocation asks for it.
A command whose purpose is to hand the terminal to another program, such as an editor, a pager, a
multiplexer, or a full-screen view, does not prompt, and its name or its flag says that it hands over. A
terminal check may change presentation, such as color or paging, never what the command does or the
input it needs. A command that needs a terminal and has none fails with an error (`[CLI-2]`). Decidable
reading: no slice reads from the terminal unless a flag of the invocation asks for it. The enforcement
class stays `[auto]`, and `rules.lock` is unchanged.

**What you must now satisfy:** a command prompts only when a flag asks for it, not because a terminal is
attached. A command that hands over the terminal says so in its name or its flag. A command that needs a
terminal and has none exits with an error.

**`[CLI-8]`: a command that ends on a signal exits 128 plus the signal number, and a command that hands
over the terminal exits with the child's status. Tightened, major under `[VER-2]`.**

`appendix/cli.md` under `[CLI-8]` names two cases outside the three codes. A command that ends on a
signal exits as the shell convention fixes: `130` for SIGINT. A command whose purpose is to hand the
terminal to another program, such as an attach or an exec, exits with that program's exit status, and its
name or its help says that it hands over. Neither is a wider exit-code matrix (`[CLI-9]`). Decidable
reading: the root maps category to exit code in one place, and no slice exits the process. The
enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**What you must now satisfy:** a command that ends on a signal exits 128 plus the signal number, not `1`.
A command that exits with a child's status says in its name or its help that it hands over.

**`[CLI-10]`: every CLI has the debug flag, and it is the only switch for trace output. Tightened, major
under `[VER-2]`.**

The rule could be read as a requirement for a debug flag or as a constraint on a flag that exists.
`appendix/cli.md` under `[CLI-10]` states the requirement: every CLI has one global debug flag at the
root, and that flag is the only switch for trace output. Decidable reading: one flag at the root; no
slice module configures a logger or tracer. The enforcement class stays `[auto]`, and `rules.lock` is
unchanged.

**What you must now satisfy:** a CLI that has no global debug flag adds one at the root. No other flag or
environment variable turns on trace output.

**`[ERR-3]`: a surface that an app profile names as a presentation boundary renders, as the root does.
Loosened, minor under `[VER-2]`; the working version stays `0.9.0`.**

The rule read "Slices raise. The root renders. Nothing else renders." The full-screen view in
`appendix/cli.md` § Boundary renders errors while it runs, so a project that adopted the baseline and the
CLI profile could not satisfy both. The first sentence and the contract line now read: "Slices raise. The
root renders, and so does a surface an app profile names as a presentation boundary. Nothing else
renders." The CLI profile names one such surface: the full-screen view while it runs. `rules.md` and the
generated contracts carry the new statement. Every project that conformed to the old wording conforms to
the new one. The enforcement class stays `[review]`, and `rules.lock` is unchanged.

**`[CLI-11]` has a decidable reading. Clarified, minor under `[VER-2]`; the working version stays
`0.9.0`.**

`appendix/cli.md` under `[CLI-11]`: trace output is written to `stderr` only, and only when the flag is
set. "Default mode stays quiet" already required it. The enforcement class stays `[auto]`, and
`rules.lock` is unchanged.

**`[XCUT-2]`, `[STRUCT-3]`: a crosscut may be scoped to one feature package. Clarified, minor under
`[VER-2]`; the working version stays `0.9.0`.**

`PRODUCTION.md` § 7 permits a crosscut that only one package's slices consume to live in that package.
`[XCUT-1]` to `[XCUT-3]` bind it as they bind a root-level crosscut. `[STRUCT-3]` binds root-level
crosscuts only. A package-scoped crosscut is not a query module: `[STATE-1]` and `[STATE-2]` hold inside
the package. Both enforcement classes stay `[auto]`, and `rules.lock` is unchanged.

**`[MODEL-2]` permits a role-named module inside a feature package. Clarified, minor under `[VER-2]`; the
working version stays `0.9.0`.**

`PRODUCTION.md` under `[MODEL-2]` states that the rule names packages. A module inside a feature package
may carry the name of its role, such as `model`, `store`, or `render`, when the package names the
capability. `[GROW-2]` gives the same permission to a split slice. A root-level module is a crosscut, and
`[XCUT-2]` names it for its concern. The enforcement class stays `[review]`, and `rules.lock` is
unchanged.

**`[STATE-2]`'s decidable reading permits a query in the crosscut for an external tool or for files
another program owns. Clarified, minor under `[VER-2]`; the working version stays `0.9.0`.**

The row in `PRODUCTION.md` § "Enforcement of the baseline" flagged such a crosscut as a shared
data-access package. It now states that the crosscut may hold a query whose parsing carries a
must-not-diverge invariant, as `[MODEL-4]` and `[STATE-5]` state. The rule text and the contract line are
unchanged. The enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**`templates/CORAL.md` ends at the YAML block. Patch-level: a template. No rule was added, tightened,
loosened, or retired, and no ID or enforcement class moved.**

The template's closing paragraph said what prose below the block holds. A project copies the template,
so the paragraph was copied into the project, where it described prose that the project does not have.
`CONVENTIONS.md` § "`CORAL.md` — the project's adherence record" states what that prose holds.

## 0.8.0 — 2026-10-28

**A code comment holds only what the code does not show, and setup pins the skill an agent follows for
comments and documentation.** One rule is **added**, `[COMMENT-1]` `[review]`, in the production
baseline. Under `[VER-2]` the batch is **major**, and the `0.y.z` clause cuts it as a **minor**. Nothing
was retired, no enforcement class changed, and `rules.lock` goes from 180 to 181 rules.

Setup in `README.md` § "Start a project" gains a dependency and a step, and neither is a rule. Every
agent loads haddock's `doc-maintenance` skill by URL at `v0.5.0`, the haddock tag this release pins. A
conflict check compares the project's agent instructions with the contract, the two protocols, and the
skill, at setup and again when the project changes `targets`.

**`[COMMENT-1]` `[review]` is added: a comment holds only information the code does not show. Major under
`[VER-2]`: a rule is added.**

`[COMMENT-1]` is a production-baseline rule, defined in `PRODUCTION.md` § 22 and listed in its Agent
Execution Contract. A comment states a constraint, the reason for the current design, or behavior a
competent reader would get wrong: the behavior of a library, the language, the runtime, the platform, an
external service, or a consumer. Best-practice advice is not in that scope. A comment is short unless it
warns about such behavior. It may state the reason that a simpler approach is incorrect. It records no
change history and does not describe how a decision was reached. When a comment would say what a
function does, the remedy is a new name for the function or its parameters. A doc comment that a
language's convention expects on an exported identifier, such as Go's, is allowed, and it states what a
caller can rely on beyond the name and the signature. The documentation of a published contract is not
held to the minimum, consistent with `[CONTRACT-1]` and `[LIB-7]`. A `REVIEW:` note that `[AGENT-2]`
requires is outside the rule, and it is deleted when the human decides.

**What you must now satisfy:** in a project that adopts the production baseline, a comment that records
change history, describes how a decision was reached, or says what a function does is a finding. An
expected doc comment on an exported identifier is a finding only when it adds nothing beyond the name
and the signature.

No rule was retired, and no enforcement class changed. `rules.lock` goes from 180 to 181 rules.
`CONVENTIONS.md` § "Everything else" gains a ground for a non-kernel rule, a maintainability convention,
and lists `[COMMENT-1]` under it. The adherence records this repository resolves target `0.8.0`: the
worked example in `CONVENTIONS.md`, `templates/CORAL.md`, and `examples/go-api-slice/CORAL.md`. The
example project's generated `CORAL-CONTRACT.md` lists `[COMMENT-1]`. The example project's Go comments
that added nothing beyond the code are rewritten or deleted, and the quotes on
`examples/go-api-slice.md` match them. The audit skill lists comment content among the
production-baseline concerns.

**haddock's `doc-maintenance` skill is a setup dependency, and setup includes a conflict check.
Patch-level: setup instructions, a snippet line, and a build check. No rule was added, tightened,
loosened, or retired, and no ID or enforcement class moved.**

`README.md` § "Start a project" names the dependency: `doc-maintenance` from haddock, at tag `v0.5.0`.
Each Coral release pins one haddock tag. The agent-instructions snippet gains a line that loads the
skill's `SKILL.md` by URL at that tag, so every agent loads the same version, and
`examples/go-api-slice/AGENTS.md` gains the same line. For Claude Code, the section also documents a
plugin install pinned to the tag. It states that `claude plugin marketplace add` fails when a settings
file already declares the marketplace without the tag, and that setting `ref` in that declaration fixes
it. The skill is not a rule, because a rule is reviewed against source code, and the use of a skill is
not visible there.

The conflict check is a setup step. The agent reads every instruction source it loads in the project,
compares each source with `CORAL-CONTRACT.md`, the two protocols, and `doc-maintenance`, and reports each
conflict. It resolves none (`[AGENT-2]`). A human edits the conflicting source, or records an exception
in `CORAL.md` when the project deviates on purpose. The check runs at setup, and again when the project
changes `targets`. `README.md` § "Start a project" describes it. The header of this file and `[VER-3]`'s
commentary in `CONVENTIONS.md` link to it where they describe an upgrade.

`scripts/agent-instructions.test.mjs` fails the build when `examples/go-api-slice/AGENTS.md` differs
from the README snippet, or when two references to haddock name different tags.

---

## 0.7.0 — 2026-10-24

**Rules apply by declaration: a rule binds a project through the kernel or through the project's own
`CORAL.md`, and through nothing else.** Two rules are **added**, `[VER-6]` `[auto]` and `[ERR-5]`
`[guide]`, and `[ERR-1]` becomes a kernel rule that binds unconditionally. Under `[VER-2]` the batch is
**major**, and the `0.y.z` clause cuts it as a **minor**. Nothing was retired, no enforcement class
changed, and `rules.lock` goes from 178 to 180 rules. The entries below record each tightened, loosened,
or clarified rule.

The two major entries are the applicability pass, which adds `[VER-6]` and makes the production baseline
opt-in, and the error-model pass, which moves `[ERR-1]` into the kernel and the six categories into
`[ERR-5]`. A project declares what it adopts, and at which scales, in its `CORAL.md`, and a generator
writes its execution contract, `CORAL-CONTRACT.md`. The baseline has its own document, `PRODUCTION.md`.
The `coral-lint` tool and the enforcement-tier model are removed. Two agent protocols are published under
`guides/`. The Go example is an executable project, and CI runs the build on every pull request.

**`tools/coral-lint` is removed. Patch-level: the tool was outside the versioned rule set, no rule was
added, tightened, loosened, or retired, and no ID or enforcement class moved.**

Coral's claim is that predictable boundaries let an agent develop and evolve software while a human
keeps architectural authority. A linter tests rule obedience, and obedience is not the claim. Until the
architecture has been tested against the claim it makes, no Coral-specific checker is required or
maintained, so the one that existed is deleted rather than left half-built: `tools/coral-lint/` with its
checks, tests, packaging, `CORAL.md` and `coral.toml`, and the `check:lint` script that ran it. Git
history keeps it.

Nothing a project cites changes. Every rule keeps its ID, its text and its `[auto]`, `[review]` or
`[guide]` class, and `rules.lock` and `rules.md` are byte-identical. `check:lint` was never part of
`npm test`, so no build gate changes. The linter's own `CORAL.md` was one of two adherence records the
build resolved. The worked example in `CONVENTIONS.md` remains, and the gate still discovers any real
record in the doc tree. The enforcement tiers and the `[auto]` definition are not restated by this entry.

**The enforcement tiers are retired, and `[auto]` no longer promises a checker. Patch-level: prose that
leaves conformance unchanged. No rule was added, tightened, loosened, or retired, and no ID or
enforcement class moved.**

`ARCHITECTURE.md` and `PRODUCTION.md` described enforcement in three tiers: blocking static checks, one
per `[auto]` rule; an LLM reviewer, advisory first and graduated to blocking per check; and behavior
tests. The static tier never ran, and the graduation lifecycle described a tool that does not exist.
The two documents now state two verification means, behavior tests in the slice's own tests and review,
and three constraints on review: flag drift as a question, one slice per pass with the applicable
contract as input, and the human as the final gate on anything irreversible. "Static-first" goes with
the static tier. The per-rule table in `PRODUCTION.md` stays as the decidable reading of each `[auto]`
rule the baseline defines. It states what a reviewer or a future check decides, and it promises no tool.

`CONVENTIONS.md` now defines `[auto]` as decidable by deterministic analysis in principle. The class
describes the rule, not a checker, and no Coral tool is promised for it. `index.md` and `README.md`
restate that definition. The sentence "new rule ID → new `[auto]` check (or `[review]` note) → enforced
going forward" is removed from `CONVENTIONS.md` and `ARCHITECTURE.md`.

"Rules and verification" in `CONVENTIONS.md`, added earlier in this batch, keeps its principle and loses
its tool wording. The reversal is deliberate. Conformance and verification coverage stay separate, and a
rule still binds whether or not anything verifies it. The section no longer describes Coral tooling that
enforces decidable rules and reports its own limitations, because no such tooling is maintained. Every
rule keeps its ID, text, and class, and `rules.lock` and `rules.md` are byte-identical.

**The `1.0.0` condition under `[VER-2]` gains a second part: the rule set has been used. Clarification,
minor under `[VER-2]`. The batch is already major, so the working version stays `0.7.0`.**

`[VER-2]` tied `1.0.0` to one condition, that every core appendix is complete. Completeness is now
necessary and not sufficient. `1.0.0` is cut when every core appendix is complete, and the rule set has
been used to build and change at least one real application, and the findings from that use have been
acted on. The `0.3.0` note below held `1.0.0` back because the rules had not been read. That reason is
now part of the condition rather than a note beside it.

The condition is stated once, in `CONVENTIONS.md` under `[VER-2]`. The Appendix Index in
`ARCHITECTURE.md` and the header of this file link to it instead of restating it. The header's
restatement had drifted: it said "every appendix", and the rule says every *core* appendix.

`README.md` and `index.md` now state what Coral claims, what is not a goal for `1.0.0`, how the claim
is validated, and what would count against it. The claim is that Coral's conventions let a coding agent
implement, change, and replace features with less human implementation work, while a human keeps
architectural control. A Coral-specific linter, a multi-agent harness, and a conformance score used as a
quality measure are not goals for `1.0.0`. Coral is validated by use on real projects first. A
controlled comparison against other architectures is deferred. No empirical validation exists yet.

`[VER-2]`'s first sentence is unchanged, so its contract line and its entry in `rules.md` are unchanged.
No rule ID or enforcement class moved, and `rules.lock` and `rules.md` are unchanged.

**The recommended adoption configuration is recorded as a template, and the production baseline is
stated as the recommended default for an application. Patch-level: prose and a template. No rule was
added, tightened, loosened, or retired, and no ID or enforcement class moved.**

`templates/CORAL.md` is an adherence record for the kernel, the production baseline, and the `backend`
app profile, at `app` scale, with no exceptions and no extensions. Its `targets` names the working
version, because the build resolves every `CORAL.md` in the tree against the rule set these documents
describe. `README.md` gains a "Start a project" section: copy the template, run `contract:generate` from
the Coral checkout, and add an agent instructions file that loads `CORAL-CONTRACT.md`. The generator
first ships in `0.7.0`. `README.md` and `index.md` state that the baseline is the recommended default
where they introduce it. Adoption stays explicit, and `rules.lock` and `rules.md` are unchanged.

**A decision and escalation protocol for agents is published as `guides/deciding-and-escalating.md`.
Patch-level: a protocol document that defines no rule. No rule was added, tightened, loosened, or
retired, and no ID or enforcement class moved.**

The document sorts an implementation decision into one of three classes, each with a test: agent-owned,
constrained, and human-owned. It defines the escalation record an agent writes when it asks, where a
human decision is recorded so a later session does not reopen it (`CORAL.md` for a rule deviation, a
project decision log for the rest), and the classification a review applies to each escalation:
warranted, avoidable, or missed. It cites `[AGENT-1]` to `[AGENT-5]` and the `CORAL.md` format under
`[VER-5]`, and restates none of them. The sidebar gains a protocols group that is not an adoption layer.
The README's "Start a project" snippet tells the agent to load the protocol from the live site, and
"The documents" names `guides/`. `rules.lock` and `rules.md` are unchanged.

**A behavioral verification protocol is published as a guide. Patch-level: prose. No rule was added,
tightened, loosened, or retired, and no ID or enforcement class moved.**

`guides/behavioral-verification.md` defines no rule. It states the acceptance criterion format: one
observable trigger, one observable outcome, at a boundary a user or a caller can see, with the outcome
stated independently of the implementation. It gives one example, for the `backend` profile. It
defines a coverage checklist with the condition under which each item applies, and the change process
for expected behavior: an agent proposes the criterion text and the test diff together, a human
approves, and both land in one change. It states the relationship to the slice's own unit and
integration tests, and the replacement check: a feature is replaceable when its acceptance tests pass
against the new implementation without edits, or with edits a human approved. It cites `[TEST-1]` to
`[TEST-4]`, `[ERR-1]`, and `[ERR-2]`, and prescribes no test framework, layout, or boilerplate beyond
what those rules require. The sidebar's protocols group and the README's "The documents" section list
the guide, and the "Start a project" snippet tells the agent to load it. `rules.lock` and `rules.md` are
unchanged.

**`[ROOT-2]` no longer forbids the root importing a crosscut, an adapter, or a slice's entry point in
order to wire it. Loosened and clarified, minor under `[VER-2]`. The batch is already major, so the
working version stays `0.7.0`.**

The rule read "the root module imports no persistence or domain-internal module". `[ROOT-1]` requires
the root to construct crosscuts and `[MODEL-4]` requires it to wire the persistence adapter, and in a
language with constructor injection the root imports what it constructs, so every Go root failed the
decidable reading. The rule now reads: the root imports no slice-internal module and makes no
state-access call. The commentary names what the root imports in order to wire, and states that where
a slice's entry point and its behavior share one package the check reads what the root references. The
contract line, the decidable-reading row, the vocabulary table in `CONVENTIONS.md`, and `rules.md`
carry the same reading. The enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**`[BE-8]` states the scoped-miss `404` as raised through the error model. Clarified, minor under
`[VER-2]`; the working version stays `0.7.0`.**

The first sentence and the contract line placed the scoped miss beside `401` and `403`, outside the error
model, while the commentary, `[BE-5]`, `[BE-6]`, and `[ERR-5]` had the slice raise the missing-resource
category and the root map it to `404`. Both now state that mechanism: `401` and `403` are rendered at the
boundary that decides them, never through the error model; a scoped query that does not match raises the
missing-resource category in the slice, `[BE-5]` renders it, and it reaches the client as a `404`
indistinguishable from a genuine miss. `guides/behavioral-verification.md` item 7 restricts "no
slice-owned `code`" to `401` and `403` and states that the scoped-miss body equals the genuine-miss body.
Conformance under the commentary's reading is unchanged. The enforcement class stays `[review]`, and
`rules.lock` is unchanged.

**The Go example is an executable project, `examples/go-api-slice/`, and its page excerpts the code.
Patch-level: example code and prose. No rule was added, tightened, loosened, or retired, and no ID or
enforcement class moved.**

The project builds, passes `go vet`, and runs its tests with `go test ./...`. It has two roots:
`cmd/api` serves, and `cmd/migrate` applies the migrations the owning package defines under
`internal/document/migrations/` through a `db` crosscut that owns the pool and the migration ledger
and holds no capability's query or schema. The API does not migrate at startup; the project's README
records that as its choice. It carries the template's `CORAL.md` with `targets: "0.7.0"`, the
generated `CORAL-CONTRACT.md`, and an `AGENTS.md` holding the README's agent-instructions snippet. The
directory is excluded from the rule scanner and from the site.
A test under `scripts/`, run by `check:rules`, resolves the project's record, regenerates its contract,
and fails when the committed file differs, and holds every Go and SQL fence on the page to being a
verbatim excerpt of a project file.

The code conforms to the generated contract where the page did not. One package per capability,
`internal/document/`, holds the body and the HTTP edge, and no package is named for a technical role
(`[MODEL-2]`). The root registers one error handler that renders `{category, code, message}` and maps
every declared category to a status; handlers return a failure and write only the success status
(`[BE-5]`, `[ERR-3]`). A request without a verified tenant is rejected by the middleware with `401` and
a minimal body (`[BE-8]`), and a scoped miss reaches the client as a `404` whose body equals a genuine
miss. Routes carry the `/v1` prefix, and the strategy is written down (`[BE-7]`). Configuration is
a crosscut both roots consume, and either root fails at startup on a missing `DATABASE_URL` or an
unreachable database (`[CONFIG-1]`, `[CONFIG-3]`). Every `code` is minted by the slice (`[ERR-2]`),
and no unit test duplicates a behavior test (`[TEST-3]`). The behavior tests run at the HTTP boundary
against an in-memory store and state their criteria in the behavioral verification protocol's format.
A tenant-isolation test and a migration test against a real Postgres run when `DATABASE_URL` is set
and skip otherwise. The page cites the code by GitHub URL, quotes `[ERR-3]` as the rule states it, and
names only import cycles and single-package code generation as Go constraints. `rules.lock` and
`rules.md` are unchanged by this entry.

**`[BE-5]` reports a status written for a raised failure, and states that the success status is written
at the slice's boundary. Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The rule read "No slice chooses a status or constructs its own error response ... a status-code write
inside a slice module is a violation", while `[BE-2]` fixes a success status by the slice's effect, and
that status is written somewhere. Applied as a check, every `create` slice that writes `201` failed. The
rule now reads: no slice chooses a status for a raised failure, a status-code write for a failure inside
a slice module is a violation, and the success status `[BE-2]` fixes is written at the slice's boundary
by the handler that returns the result. The canonical slice in `CONVENTIONS.md` states that the root
renders what the slice raises and no longer says that the root renders the success result. The first
sentence and the contract line are unchanged, so `rules.md` is unchanged. The enforcement class stays
`[auto]`, and `rules.lock` is unchanged.

**`[IDEM-3]` governs an operation whose effect changes, and excludes the dedupe or idempotency key that
`[IDEM-5]` requires. Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The rule read "Do not make a non-idempotent operation behave idempotently without renaming it", while
`[IDEM-5]` requires a platform-redelivered handler to be idempotent through a key and `[BE-4]` permits
one on a synchronous `POST`. A keyed `create` handler behaves idempotently per key, so satisfying
`[IDEM-5]` or `[BE-4]` read as a violation of `[IDEM-3]`, and `[IDEM-1]`'s table has no name for it.
The rule and its contract line now state that the key `[IDEM-5]` requires makes the handler a safe no-op
on repeat and changes neither the operation's effect nor its name, and that `[IDEM-3]` governs an
operation whose effect changes. The commentary states that a profile may offer a key where the platform
does not redeliver, as `[BE-4]` does for a synchronous `POST`, and that the same reading applies.
`[IDEM-5]`'s commentary names `[IDEM-3]` beside `[IDEM-4]` as what the key reconciles, and
`appendix/cli.md`'s restatement of `[IDEM-3]` carries the new reading. `rules.md` carries the new
contract line. The enforcement class stays `[review]`, and `rules.lock` is unchanged.

**`[STATE-2]`'s decidable reading states the direction of interface ownership, and `[BUCKET-1]`'s names
every bucket the rule names. Patch-level: two rows of the enforcement table in `PRODUCTION.md`. No rule
was added, tightened, loosened, or retired, and no ID or enforcement class moved.**

The `[STATE-2]` row read "no shared repository/data-access package", which fails the shared adapter
package that the rule's commentary and `examples/go-api-slice.md` call conformant. The row now applies
the commentary's test: no shared package that defines the data-access API and that slices import; a
shared package that implements the ports the slices declare, and imports the slices to do so, is an
adapter (`[MODEL-4]`). The `[BUCKET-1]` row adds `shared/` and `repository/`, which the rule already
names. The rule texts, the contract lines, `rules.lock`, and `rules.md` are unchanged.

**`[MODEL-2]`'s commentary classifies a generated persistence package as `[MODEL-4]`'s adapter, not as
banding. Patch-level: commentary. No rule was added, tightened, loosened, or retired, and no ID or
enforcement class moved.**

The commentary named Go's import-cycle rules and single-package code generation as the common case that
forces one capability across packages, while `[MODEL-4]` classifies the generated persistence package as
an adapter and the Go example keeps the capability in one package. The commentary now states that those
pressures force no band: they produce a shared adapter behind the ports the slices declare and one-way
arrows, and the capability stays one package. The pointer to `examples/go-api-slice.md` names that
shape. `[MODEL-4]`'s commentary states the reason the adapter category exists and names the example's
`store` package as that category, without the history of how the example once described it. The rule
sentences, the contract lines, `rules.lock`, and `rules.md` are unchanged.

**`[BE-1]` states the slice's unit: a directory where the language's package is a directory and the
capability holds more than one operation, and a file inside the capability's package otherwise.
Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The rule read "The slice directory is the singular capability + effect verb", which in a language whose
package is a directory requires a verb-named package for a capability with one operation, while the
contract line and `[STRUCT-2]` name the slice and leave its unit to the language. The sentence now names
the slice for the singular capability plus its effect verb and states the unit. The contract line
already carried that reading and is unchanged, so `rules.md` is unchanged. `examples/go-api-slice.md`
cites the rule for its one-operation package and records no deviation. The enforcement class stays
`[review]`, and `rules.lock` is unchanged.

**The generated contract states the governance ground for an omitted rule and names `[AGENT-5]`.
Patch-level: generated prose, `CONVENTIONS.md` prose, and a guide. No rule was added, tightened,
loosened, or retired, and no ID or enforcement class moved.**

The contract's preamble said that every `[auto]` or `[review]` rule it does not list belongs to a scale,
a layer or a profile the project has not adopted. `[AGENT-5]` is a `[review]` rule in the
framework-governance layer, which no project can adopt, and it instructs the agent mid-task, so an agent
reading only the contract could conclude that it did not bind. The preamble now states the third ground:
framework-governance rules bind how the project relates to Coral, not its source, and the layer cannot
be adopted, so the file omits them. It names those rules from the rule model, and it states `[AGENT-5]`'s
instruction. `scripts/execution-contract.test.mjs` asserts the sentence. `CONVENTIONS.md` § "The
generated execution contract" and `guides/deciding-and-escalating.md` state the same ground. The example
project's contract is regenerated. `rules.lock` and `rules.md` are unchanged.

**`CONVENTIONS.md`, `README.md`, and the changelog header state when a project targets the working
version. Patch-level: prose. No rule was added, tightened, loosened, or retired, and no ID or enforcement
class moved.**

`CONVENTIONS.md` § "Two versions: released and working" and the adherence-record section said that a
consuming project can target the released version only, and the changelog header said that the
Unreleased section is not a version anybody can target, while `README.md` § "Start a project" tells a
project that generates from `main` to set `targets` to the working version, which the generator holds
it to. Both now state the condition: a project pins a released version once a release carries the
generator; until `0.7.0` is cut, a project that generates its contract from `main` targets the working
version, and the generator refuses any other target. `README.md` § "Versioning, and how a project
records where it differs" and the header comment of `scripts/check-versions.mjs` state the same
condition. `[VER-3]`'s text and the resolver are unchanged, and the `Written against **Coral x.y.z**`
marker keeps naming the released version. `rules.lock` and `rules.md` are unchanged.

**`examples/backend-review.md` cites `[IDEM-5]` and `[BE-4]` for the idempotent consumer. Patch-level:
an example. No rule was added, tightened, loosened, or retired, and no ID or enforcement class moved.**

The review cited `[CHAN-5]` alone for the requirement that an at-least-once consumer is idempotent, and
`[CHAN-1]` beside `[CONTRACT-1]` for the published `client` package. Both `[CHAN-*]` rules bind at
system scale, and the canonical configuration declares `scales: [app]`, so an agent holding that
contract found neither and could read the requirement as one its project had not adopted. The finding
now cites `[IDEM-5]` and `[BE-4]`, which the canonical contract lists, and keeps `[CHAN-5]` as the rule
that binds where a repository declares `system`. The method's rule list gains a redelivery item, and
`[CHAN-1]` is marked as binding at system scale beside `[CONTRACT-1]`. The page's
`Written against **Coral 0.6.0**` line is unchanged. `rules.lock` and `rules.md` are unchanged.

**The documents, guides, audit skill, and example pages are revised to describe the current system.
Patch-level: prose. No rule was added, tightened, loosened, or retired, and no ID or enforcement class
moved.**

A maintenance pass removed change narration and corrected statements that had drifted from the repository
in `CONVENTIONS.md`, `ARCHITECTURE.md`, `PRODUCTION.md`, `SYSTEM.md`, `appendix/backend.md`,
`appendix/web.md`, `appendix/library.md`, `appendix/agentic-app.md`, `appendix/gh-action.md`, `README.md`,
`index.md`, `guides/deciding-and-escalating.md`, `.claude/skills/coral-audit/SKILL.md`,
`examples/cli-slice.md`, `examples/go-api-slice.md`, `examples/backend-review.md`, and the example
project's `README.md`. The document set is listed once, in `CONVENTIONS.md` § Document set, which now
names the guides, the executable project, and `templates/CORAL.md`; `ARCHITECTURE.md` § Document Set
points at it, and `index.md`'s reading order lists the guides. `CONVENTIONS.md` and `PRODUCTION.md` state
that the production baseline is the recommended default for an application and stays optional.
`appendix/gh-action.md` defers its state/effects slot to the spine, and `appendix/agentic-app.md` lists
its observability slot as deferred rather than open. `examples/backend-review.md` carries the same
unreleased-rule note as the other example pages, because its `system`-scale conditions rest on `[VER-6]`.
No rule sentence, contract line, or enforcement-table row changed, so `rules.lock`, `rules.md`, and the
example project's contract are unchanged.

**`[ROOT-2]` counts handing an owning package's migrations to the `db` crosscut as wiring. Clarified,
minor under `[VER-2]`; the working version stays `0.7.0`.**

The decidable-reading row listed a slice's schema among what the root must not import and named
constructing, injecting, and registering as wiring, while both example roots hand the owning package's
schema to `db`: `cmd/migrate` passes `document.Migrations` to `db.Migrate`, and the CLI's `app.py` passes
`add.SCHEMA` to `db.migrate`. Read literally, the row failed both. The row now counts handing an owning
package's migrations to the `db` crosscut as wiring, and the commentary states that bootstrap migration
through `db` is not a slice state-access call. `examples/go-api-slice.md` and `examples/cli-slice.md`
state the same reading at their roots. The rule sentence and the contract line are unchanged, so
`rules.md` is unchanged. The enforcement class stays `[auto]`, and `rules.lock` is unchanged.

**The vocabulary gives an app one composition root per executable it ships. Patch-level: vocabulary
prose. No rule was added, tightened, loosened, or retired, and no ID or enforcement class moved.**

`CONVENTIONS.md`'s vocabulary table, `ARCHITECTURE.md`'s category table, and `index.md` gave an app
exactly one composition root, while the Go example ships two executables, `cmd/api` and `cmd/migrate`,
each with its own root. All three now state one composition root per executable the app ships, and
`examples/go-api-slice.md` describes its two roots in those terms. `rules.lock` and `rules.md` are
unchanged.

**`[WEB-1]` names the slice's unit as one page-action or business operation, triggered by its route or
endpoint. Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The rule, its contract line, and the slot summary read "one route / page-action / endpoint", which for an
HTTP endpoint made the route the slice's unit, while `[BE-1]` makes the slice one business operation and
the route its trigger. All three now state the unit as one page-action or business operation and the route
or endpoint as its trigger, citing `[BE-1]`. `rules.md` carries the new contract line. The enforcement
class stays `[review]`, and `rules.lock` is unchanged.

**`[XCUT-3]`'s contract line permits a direct import of a pure, stateless crosscut, as the rule does.
Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The contract line read "Inject crosscuts", while the rule and its commentary require injection only for a
crosscut that holds configuration, a connection, or per-trigger state, and allow a pure, stateless one to
be consumed by direct import. The line now states that distinction. The rule sentence is unchanged;
`rules.md` and the example project's contract carry the new line. The enforcement class stays
`[review]`, and `rules.lock` is unchanged.

**`[STATE-1]`'s contract line keeps state-access logic local to the slice that needs it, as the rule
does. Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The contract line read "the slice that owns it", while the rule reads "the slice that needs it" and
`[STATE-5]` places ownership at the feature package, not at a slice. The line now matches the rule.
`rules.md` and the example project's contract carry the new line. The enforcement class stays
`[review]`, and `rules.lock` is unchanged.

**`[TEST-1]`'s contract line names real or realistic temporary infrastructure, as the rule does.
Clarified, minor under `[VER-2]`; the working version stays `0.7.0`.**

The contract line read "real infra", narrower than the rule's "real or realistic temporary
infrastructure", so an agent holding only the contract could read an in-memory store or a disposable
test schema as non-conformant. The line now matches the rule. `rules.md` and the example project's
contract carry the new line. The enforcement class stays `[review]`, and `rules.lock` is unchanged.

**`[SYS-TEST-3]`'s contract line gates producer releases on the verification `[SYS-TEST-2]` requires,
not on consumer-driven contracts specifically. Clarified, minor under `[VER-2]`; the working version
stays `0.7.0`.**

The contract line read "provider verification against consumer contracts", while the rule and
`[SYS-TEST-2]` accept any executable compatibility artifact and name consumer-driven contracts as one
technique. The line now names the property and where it runs, the producer's own CI. `rules.md` carries
the new line; the example project declares `app` scale only, so its contract is unchanged. The
enforcement class stays `[review]`, and `rules.lock` is unchanged.

**`[AGENTIC-10]` counts four LLM-specific hazards. Clarified, minor under `[VER-2]`; the working
version stays `0.7.0`.**

The rule sentence said "Three LLM-specific hazards" above four bullets, while its contract line and the
slot summary already said four. The sentence now says four. The contract line is unchanged, so `rules.md`
is unchanged. The enforcement class stays `[review]`, and `rules.lock` is unchanged.

**`[AGENTIC-11]`'s harness-safety layer asserts the risk-gated policy `[AGENTIC-5]` requires, not a
blanket gate on irreversible actions. Clarified, minor under `[VER-2]`; the working version stays
`0.7.0`.**

The third test layer read "that irreversible actions gate", which tests the blanket gate `[AGENTIC-5]`
rejects: that rule gates by risk against an explicit policy, and an action inside the policy's bounds
proceeds. The layer now asserts that an action outside the policy's bounds, or unclassified by it,
escalates while one inside them proceeds. The contract line is unchanged, so `rules.md` is unchanged.
The enforcement class stays `[review]`, and `rules.lock` is unchanged.

**`[ERR-1]` becomes the kernel error-model invariant, and the six categories stop being universal. Major
under `[VER-2]`: a rule that was opt-in now binds unconditionally.**

Coral required a predictable error architecture and stated it as a fixed vocabulary. `[ERR-1]` named
exactly six categories — `usage`, `validation`, `not_found`, `conflict`, `infrastructure`,
`internal` — and lived in the production baseline. Two things were wrong with that. The
architectural claim Coral actually needs is that *there is one declared model per app or published
package, and presentation belongs to a boundary rather than to a slice*, which is agent-justified
and belongs in the kernel. The six names are a good default vocabulary, which is not. A project with
a three-category taxonomy was non-conformant for the category count alone, and a project that had
adopted nothing owed no error model at all.

**`[ERR-1]` is now a kernel rule, stated in `ARCHITECTURE.md`.** Each app or published package declares
one small, stable, structured error model for its own slices: its categories are declared once for
that app or published package, every failure a slice raises is constructed through that declared
model, and presenting a raised failure belongs to a boundary that owns an observable contract, never
to a slice. It prescribes
**no number of categories and no names**. A project that declares its own small, stable taxonomy is
conformant, and needs no `[VER-5]` exception merely because its categories differ from Coral's
recommended ones. What it still cannot do is let a slice mint a category locally or present a failure in
passing: changing the taxonomy is a change to a shared declaration, made where that declaration lives,
and where the right category is genuinely unclear `[AGENT-2]` applies — flag it rather than guess.

**The unit is the app or published package, not the repository.** An app is one deployable unit, and
the rule binds at that grain. A repository holding a backend and a CLI holds two error models unless
somebody deliberately shares one, and apps composing into a system acquire no cross-app taxonomy
from this rule — each raises and presents inside its own boundary. `[XCUT-1]` still decides, per
app, whether that model becomes a physical crosscut.

**The presentation half is stated as ownership rather than as a root, so it holds for a library.** "One
boundary owns rendering it" would have been ambiguous for exactly one core profile: a library has no
composition root of its own (`[ROOT-3]`), never renders, and may have many independent consumers. The
rule now says presentation belongs to a boundary that owns an observable contract and never to a slice. A
library satisfies it by declaring the model its slices raise through and presenting nothing; presentation
happens in each consuming application, at that application's own boundary under its own `[ERR-1]`. Zero
renderers in the package is the rule met, not an exception to it.

**What the kernel deliberately does not reach.** `[ERR-1]` asks for a classification drawn from a
declared model. It fixes no field layout and requires no stable per-error identifier, so a kernel-only
project does not acquire stable error codes by implication. `{category, code, message}` with a
slice-owned stable `code` is `[ERR-2]`, production baseline; a library's public error identity is
`[LIB-8]`.

**"Defined once as a crosscut" did not survive the move, deliberately.** The old wording would have made
`[XCUT-1]` and `[ERR-1]` contradict each other for a one-slice app: `[XCUT-1]` promotes only against
genuine sharing, and a kernel rule demanding a crosscut regardless would force the `[DUP-4]` failure. The
invariant is **one definition**. Once two slices consume it, it qualifies as an error crosscut on
`[XCUT-1]`'s own terms, because it carries exactly the must-not-diverge invariant that rule asks for.

**Its kernel rationale, against the four-part membership test:** drop the operating model and Coral would
say "have a coherent error strategy" and stop; keep it and the vocabulary must be finite and declared,
because an agent writing the next slice either loads one small set or reconstructs local convention from
its neighbours. It defends **bounded context** (one vocabulary to load), **reviewability** (a taxonomy or
rendering-policy change lands as an architectural diff rather than inside one handler) and **drift
prevention** (categories, construction and presentation cannot diverge slice by slice). It is not general
correctness, because it constrains *where the vocabulary is declared and who renders it* rather than how
failures are handled. And nothing else in the kernel implies it.

**`[ERR-2]` and `[ERR-3]` stay in the production baseline, as refinements of it.** `[ERR-2]` is the
statically checkable enforcement and `[ERR-3]` is the baseline's realization of the rendering half —
*slices raise, the root renders, nothing else renders* — so promoting either would put an enforcement
mechanism in the kernel, which the membership test's fourth clause forbids. `[ERR-4]`, batch transaction
policy, is untouched.

**`[ERR-2]`'s statement now matches what a checker can decide, and follows `[ERR-1]`'s grain.** It said
errors carry `{ category, code, message }` and that `category` is "one of the six". A static check
sees neither the fields nor the argument values — it sees the raised type. The rule now requires a
slice to raise only through the error model declared for **its own app or published package**, never
an ad-hoc one and never a sibling unit's, and the rule text says plainly which half is `[auto]`. `{
category, code, message }` remains the baseline's concrete shape, with slice-owned `code` strings,
stated as the commentary it always was in practice. **Loosened, not tightened:** every project that
conformed to the old wording conforms to the new one.

**`coral-lint` learned the same grain, and refuses to guess it.** The `[ERR-2]` check took one
repository-wide `error_types` allowlist and applied it to every slice, so a repo holding a backend and
a CLI could pass a backend slice that raised the CLI's constructor — an `[ERR-1]` boundary violation
reported as clean. `coral.toml` now accepts `[[coral.error_models]]`, one entry per app or published
package with its own `path` and `types`, and each slice is checked against the model whose path
contains it, longest path winning. Declaring both forms is a hard config failure. This is the tool's
implementation of an already-selected rule and pulls in no applicability work.

**Three ways that per-unit check could still report a clean run, all closed.** Each looked like a pass
and was not one:

- **A repo-wide allowlist across several units.** Where a repo declares several units (`app_dirs` /
  `library_dirs`) with only the flat `error_types`, the check **skips and says why** instead of
  unioning the constructors. The flat form still means *one model for everything here*, which is true
  of a single-unit repo.
- **A raise matched by its final segment.** Two units routinely name one category the same thing, so
  comparing `b_errors.validation` against `a_errors.validation` by tail passed a cross-boundary raise —
  and a locally defined `validation()` passed for the same reason. Raise sites are now resolved to a
  constructor **identity** through the imports visible at the raise site: `from b_errors import
  validation` then `raise validation(...)` resolves to `b_errors.validation` and is a finding inside an
  app that declared `a_errors.validation`, while `from a_errors import validation as invalid` and
  `import a_errors as errors` both resolve to the declared one.
- **A file-wide view of those imports.** Python binds names lexically and in source order, and the first
  resolver did neither: an import anywhere in the file bound every raise site in it. A local `def
  validation` shadowing the import, a parameter of that name, an import sitting inside a different
  function, an import written *after* the raise, and two branches importing the name from different
  modules all passed. `pysource.raised_constructors()` now walks each scope forward, carrying binding
  state and joining branch outcomes conservatively — agreement survives, disagreement is undecidable —
  so only one definite binding reaching the raise is accepted. A same-scope `from x import *` unsettles
  the names it could have replaced.
- **An analysis that answered "no contradiction found" as if it meant "conformant".** Successive review
  rounds each found another Python semantic the resolver modelled imprecisely — lexical scope, source
  order, branches, compile-time locals, class frames, `match` captures, `del`, loop-carried bindings,
  `finally` on abrupt exits, guarded captures, walrus, exception-target cleanup. Each fix was correct and
  the pattern was the finding: settling which object a name holds is running the program. The resolver
  now proves or declines. A name is accepted only where every binding site in the scope that owns it is
  an import and they agree; a single `def` owning it, or nothing binding it, are the other two provable
  answers; **everything else skips the check and says why**. Three hundred lines of interpreter came out,
  and the provable cases — one import, one `def`, an unbound name — are unchanged.
- **A relative import flattened to its spelling.** `from .errors import validation` and
  `from ...errors import validation` both read as `errors.validation`, so a published package could
  climb into its host app and be accepted as its own. The import level is retained and the module is
  resolved against the repository through `Layout.resolve_import()`, then required to sit inside the
  unit owning the raising slice. Two units may each call their own constructor `errors.validation`.
- **A bare constructor declaration.** `types = ["validation"]` names no module. It cannot say which unit
  owns the constructor, and it never matches what `from errors import validation` resolves to, so it
  configured a check that could not pass. Both forms now require qualified entries.
- **An unresolved raise reported as a clean run.** A star import, a rebound name or an unresolvable
  relative import left the check unable to decide that raise, and a note does not change an outcome.
  `[ERR-2]` now **skips** and names the raise, the same answer an unowned slice gets.
- **The flat form covering slices outside the unit it declared.** `app_dirs = ["a"]` with a slice in
  `b/feat` states an ownership boundary that slice sits outside, and the flat taxonomy was handed to it
  anyway — the unowned-slice false pass in the other form. Where exactly one unit is declared, a slice
  outside it now skips the check. A config naming no unit states no boundary, and keeps its reach.
- **A scoped `path` naming any directory that exists.** Longest-path-wins resolution would have let a
  *feature package* under an app carry its own taxonomy, which is a second model inside one unit.
  A scoped path must now name a unit the config already declared in `app_dirs` or `library_dirs`.
  A published package nested in an app is such a unit and legitimately overrides its host.

**An uncovered slice is no longer a clean run either.** A slice inside no declared model was recorded
as a note, and a note does not change the outcome: the check still reported `ran` with zero findings
and the tool exited 0 while that slice was never examined. Unowned slices now **skip** the check and
name themselves, which is the same answer the multi-unit case gets, for the same reason.

**`[ERR-5]` `[guide]` is the recommended six-category vocabulary, and it is the one new ID in this
entry.** The list, and the explanation of what each category means, moved there intact, along with why
*this vocabulary* omits `unauthenticated` and `forbidden`. It is a `[guide]`, so it is rationale and never
a gate — a new `[guide]` rule is **minor** under `[VER-2]`, not major. It recommends and imposes nothing:
it does not ask a project on another taxonomy to reproduce its category layout, and it does not require a
recorded reason for choosing differently. The backend security behavior that used to be argued from the
taxonomy — `401`, `403`, and a scoped miss rendering as `404` — is owned by `[BE-8]`, which states it in
terms of the response rather than a category name and binds a backend whatever its taxonomy is called.
What "custom taxonomy" still never licenses is a category per slice; `[ERR-1]` owns that.

**App profiles no longer depend on baseline adoption for the existence of an error taxonomy.** This was
the concrete instance of the self-containment gap `CONVENTIONS.md` records. `[BE-5]`, `[WEB-9]`,
`[GHA-9]`, `[LIB-8]` and `[AGENTIC-9]` told slices to "raise the taxonomy" while the taxonomy was a
baseline rule, so a project adopting `app-profile: [backend]` and nothing else was told to raise something
it had selected no definition for. Each now rests on kernel `[ERR-1]` and states its own boundary's
mapping:

- **`[BE-5]`** requires the root middleware to own a **total** mapping from every declared category to an
  HTTP status. That totality is **this rule's** requirement, not `[ERR-1]`'s — the kernel asks for one
  model and presentation owned by a boundary, and the HTTP mapping is the backend's realization of it at
  the boundary a backend renders from. Adding a
  category therefore touches two central definitions, the taxonomy declaration and this table, and no
  slice or handler. A category the renderer does not know is a gap, not a custom taxonomy. The six-row
  status table stays, labelled as the recommended mapping when the project uses `[ERR-5]`'s default
  vocabulary.
- **`[BE-8]`** states the security property as observable behavior — `401` unauthenticated, `403`
  authenticated without the capability, `404` for a scoped miss — and no longer rests on the literal
  category name `not_found`. Whatever the taxonomy calls it, the scoped miss must reach the client
  indistinguishably from a genuine miss.
- **`[CLI-8]`** keeps the exit-code contract unchanged (`0` / `2` / `1`) and now reads "invalid
  invocation" rather than "usage error", so it no longer requires a category literally named `usage`. The
  root owns the mapping; `usage` → `2` is the recommended one under `[ERR-5]`.
- **`[WEB-9]`** owns its own statement that the root maps every declared category to a status and selects
  the surface, and that total mapping is attributed to this rule rather than to `[ERR-1]`. `[BE-5]`'s
  table is cited as an analogous default, not as a hidden dependency.
- **`[GHA-9]`** requires the entry point to classify every declared category as recoverable or
  non-recoverable and to own the exit-status and annotation mapping. `infrastructure` retryable,
  `usage`/`validation` not, are `[ERR-5]` examples rather than universal names.
- **`[LIB-8]`** keeps typed, inspectable errors and no rendering, and states that reclassifying an
  already-published error is breaking. `validation` → `400` is now explicitly an `[ERR-5]` example.
- **`[AGENTIC-9]`** and `[AGENTIC-4]` still require malformed model output to be a structured,
  non-success failure that never travels downstream, mapped onto the project's category for invalid
  structured output — `validation` under `[ERR-5]`.

**What a project has to do.** A project that had adopted the production baseline owes nothing new: it
already had a declared taxonomy, and `[ERR-5]` describes what it already uses. A project that had **not**
adopted the baseline gains one unconditional rule, `[ERR-1]`, and that is why the change is breaking. A
project that wanted a different taxonomy can now have one without an exception. A single-app repo running
`coral-lint` needs no config change; a repo holding several apps or packages moves its `error_types` list
to one `[[coral.error_models]]` entry per unit, and is told to rather than silently mis-checked.

**Coral rules become applicable by declaration, not by existing. `[VER-6]` is added, the production
baseline becomes opt-in, and rules carry an architectural scale. Major under `[VER-2]`: a rule is added,
and every consuming project's `CORAL.md` needs a new block before it resolves.**

Coral publishes rules for CLIs, for browsers, for systems of several apps, and for applications that call
a model at runtime. No project is the audience for all of them. Ownership layers named *who* each rule
was for. Nothing said which of those surfaces a given project had taken on. In practice whoever was
reading filled the gap: an auditor against current `main`, or an agent against whatever it happened to
load. A rule could therefore become applicable to a project because it existed in this repository. It now
becomes applicable through kernel membership or through the project's own declaration, and through
nothing else.

**`[VER-6]` `[auto]` is the new rule, and it is a kernel rule.** A project's `CORAL.md` declares the
non-kernel Coral scopes it adopts and the scales it adopts them at. A Coral rule is applicable only
through kernel membership, or through that declaration at the rule's scale. `[VER-3]` pins *which Coral*.
This pins *how much of it*. It sits beside `[VER-3]` and `[VER-5]` in the kernel for the same reason they
do: without it, what an agent is answerable to is not a decided set. The four-part membership test is met
too. It is agent-justified, it defends bounded context and drift prevention, it is not general software
correctness, and it is not downstream of another kernel rule.

**The `CORAL.md` block gains `scales` and `adopts`.** Both name **ownership keys** and **scale keys**,
the stable machine identities in `CONVENTIONS.md`'s registries. They do not name tag spellings, document
names or display labels, all of which may be reworded without a key moving:

```yaml
scales:
  - app
adopts:
  production-baseline: true
  app-profile:
    - cli
  language-binding: []
  runtime-agent-profile: false
```

The kernel is implicit and cannot be listed. `framework-governance` is not an application conformance
layer, and is rejected if listed. A key that is absent is not adopted, which is what makes adding a
profile or a layer to Coral a no-op for every existing project. A **missing or invalid** declaration is
an error. The project then has an undeclared normative surface, which is a configuration finding rather
than permission to guess. `adopts: {}` is a different thing, and a legitimate one: kernel only.

**The production baseline is now `opt-in`, not `conformance`.** That is the reconciliation the rest of
this entry needed. The taxonomy said the baseline was loaded by every Coral codebase, while the model
being built said a project chooses it. Leaving both in place would have documented an option the
contracts still treated as unconditional. Its row now reads `opt-in | profile-scoped`, the same
combination `runtime-agent` already used. The Agent Execution Contracts in `ARCHITECTURE.md` and
`SYSTEM.md` mark their baseline lines with `coral:scope:baseline` accordingly. **No baseline rule's
wording, ID, enforcement class or document changed.** What changed is that a contract no longer presents
those rules to an agent as binding before anyone adopted them. The conformance surface is now the kernel
alone.

**Scale is a second applicability axis, and it is derived rather than declared per rule.** The baseline
in `ARCHITECTURE.md` governs one app. The baseline in `SYSTEM.md` governs several apps composing. That is
one ownership layer with two audiences, and the runtime-agent layer splits the same way, with
`[AGENTIC-*]` at app scale and `[ORCH-4..6]` at system scale. A standalone CLI that adopts the baseline
must not thereby owe channel versioning. A new `coral:scales` registry in `CONVENTIONS.md` maps a
document to a scale, with one row per scale plus one default row, and every rule inherits the scale of
the document it is stated in. Scale is **not** a seventh ownership layer, and not a third tag on a
definition line. It is a fact about where the rule lives, resolved once into `rule.scale`, so no consumer
repeats `page === 'SYSTEM.md'`.

**Composition is a set union with no precedence.** There is no "language binding beats app profile", no
"more specific wins", no "last layer selected wins". Declaration order carries no meaning, selecting the
same thing twice changes nothing, and no adopted layer can remove or weaken what another contributed.
Two selected Coral rules that contradict each other are a **defect in Coral**, and are reported as an
amendment rather than resolved by a hidden rule here. Resolving it locally would apply the same silent
fix in every consuming project, and leave the defect upstream.

**Path scope differs between the two records at exactly one point: the repository root.** An exception
scoped to `.` declines a Coral rule everywhere, which is a decision about the rule rather than about a
place. That is an amendment, and it stays refused. An extension scoped to `.` adds a project rule
everywhere, which is an ordinary thing for a project to need and none of Coral's business. Examples are
an organisation-specific trace header, and a metadata descriptor every capability publishes. Refusing
that would leave a project inventing artificial subdirectories, or filing an amendment for a rule Coral
should never adopt. `path: "."` is therefore allowed on an extension, and binds every path. A missing
path is still a missing decision, never the root by omission.

**A project rule ID has exactly one definition.** An extension *defines* its rule rather than selecting
an already-canonical one, so two entries under one ID are two rules answering to one citation. At a path
both cover, a finding citing it names neither. It is refused regardless of path, because differing paths
look the most reasonable case and are exactly as ambiguous: the definitions overlap wherever one path
contains the other. Duplicate *exceptions* stay legal, for the mirror reason. `[STATE-5]` already means
one thing, so two path-scoped exceptions to it are two decisions about two places.

**Version identity fails closed too.** A bare `## Unreleased` heading asserts the tree still describes
the released version. **No** heading, or no changelog at all, asserts nothing. Reading that absence as
"working equals released" would recreate the bug the identity was added to fix, one deleted file later: a
tree still holding unreleased rules while claiming the release before them. Both are now problems, and a
model carrying either does not come back `classified`.

**Exceptions and extensions are tightened, not redesigned.** `[VER-5]` already required both to name a
scoped path. The worked example showed one for the exception and none for the extension, and the example
is what people copy. It now shows both. Path semantics are stated so a tool can decide them: a
repo-relative subtree, matching that directory and everything beneath it, with glob forms refused rather
than interpreted. An exception removes its rule **only** at the paths it covers, never globally. An
exception naming a rule the project has not selected is **rejected as stale** rather than kept as a
dormant override. An extension may not carry a Coral ID or reuse a Coral family (`[VER-4]`), so
"extension" can never quietly mean "override". Replacing a Coral requirement is an exception plus a
project rule, which is two entries because it is two decisions.

**The audit skill no longer audits a repository that has no `CORAL.md`.** That fallback was the exact
behaviour `[VER-6]` forbids. Absence of a declaration is now a finding of its own, reported before any
rule family is walked. The skill may still infer a likely adoption set, as a **recommendation for a
human**, and never as the normative surface it audits against.

**What is implemented.** `scripts/applicability.mjs` is a pure resolver: it parses the record, validates
every ownership key, profile name and scale against the rule model for the declared target version,
resolves the selected rule IDs, and applies path-scoped exceptions and extensions. It reads the
registries and hardcodes none of Coral's vocabulary, so a new profile or layer needs no code change. The
build resolves `CONVENTIONS.md`'s own worked example through it (a tenth gate), because a documented
machine-readable format the machine has never read has one untested user. `yaml` is a new direct
dependency. Writing a YAML parser by hand would have been the worse of the two costs.

**Applicability is resolved version-first, and the model now says which Coral it is.** `[VER-6]` is itself
versioned, so a record targeting a release from before it legitimately has no `adopts` block — and
demanding one would apply the new rule retroactively to every existing project. The target is therefore
read before any field is required, and a record for another release is answered with *"load that
release's applicability semantics"* rather than *"your record is missing a field"*. Resolving the target
against a model that could not identify itself was the same bug one level up, so the rule model carries a
`version`, and the resolver compares against it unconditionally. There is no opt-out to forget.

**That version is the working one, not the last release.** `VERSION` moves when a batch is cut, which is
right for a release marker and wrong for an identity: between releases these documents are not the rule
set `VERSION` names, and calling them 0.6.0 described a 0.6.0 that never had `[VER-6]` in it. The
Unreleased heading now names the version this tree would ship as — `## Unreleased — 0.7.0`, beside the
compatibility statement that already decides the bump — and `loadRuleModel()` carries it as
`model.version`. A prose-only batch names no version, the working version stays the released one, and
nothing moves.

**Two version markers, answering two questions.** A `targets:` line in a record this repository owns — the
worked `CORAL.md`, `tools/coral-lint`'s — names the rule set it is resolved against, so it is the
**working** version. A `Written against **Coral x.y.z**` line on an example or a skill says which Coral
that page is good for, and the only Coral a reader can pin is one that has been cut, so it stays the
**released** version. The audit skill is the one page where that is not self-evident, because it already
implements `[VER-6]`. It says so in a note rather than moving its marker ahead of the release.

**An invalid resolution cannot be consumed as a rule set.** Fail-closed applicability was a usage
convention — a partial `selected` came back beside a list of problems, and ignoring the problems was the
easy thing to write. It is now structural: a resolution is `{ok: true, selected, …}` or
`{ok: false, problems, diagnostic}`, the invalid branch carries **no `selected` at all**, and
`effectiveRulesAt()` throws on one rather than answering emptily. One valid adoption plus one typo'd
profile name yields no consumable surface.

**`coral-lint` fails closed rather than judging what a project owes.** Every rule it checks —
`[BUCKET-1]`, `[CONFIG-2]`, `[CONC-1]`, the `[LIB-*]` pair — is production-baseline or app-profile, so
none of them binds a project that has not adopted that layer. Running the whole static registry regardless
is precisely the failure `[VER-6]` names, arriving from the tool rather than from the documents: a project
declaring `adopts: {}` is kernel-only and does not owe `[BUCKET-1]`. Until the tool can resolve a
declaration it produces a **configuration error** (its own exit code, distinct from findings) and no
findings at all. `--ignore-applicability` still runs everything, and labels the result advisory on both
channels — `"conformance": false` in the JSON. It is no longer described as a blocking gate in either
README. `coral-lint` also gains a real `CORAL.md` of its own, which Coral's build resolves with the real
resolver.

**Two things this deliberately does not do.** Fetching an older Coral to build its rule model is a
separate problem: the resolver composes from the model it is handed and refuses one whose version does not
match. And giving `coral-lint` a resolved surface needs a YAML dependency it does not have plus an
ownership/scale export `rules.lock` deliberately does not carry — `coral_lint/applicability.py` is the
seam that task fills, and `coverage.UNIMPLEMENTED` records why `[VER-6]` is not checked.

**The Coral kernel is named, and `[MODEL-1]`'s contract line is corrected. Patch-level: no rule was
added, tightened, loosened, or retired, and no ID or enforcement class moved.**

Coral's rules were not all here for the same reason, and nothing said which was which. Nine of them owe
their presence — or the strictness Coral states them at — to the operating model: an agent authors the
code while a human retains architectural authority. Remove that premise and Coral would substantially
relax `[BOUND-2]`, `[MODEL-1]`, `[XCUT-1]`, `[COMPOSE-1]`, `[TEST-1]`, `[AGENT-2]`, `[AGENT-4]`,
`[VER-3]` and `[VER-5]`. `CONVENTIONS.md` now names that subset, states the four-part membership test,
and maps each member to the property it defends (locality, bounded context, deterministic placement,
reviewability, self-verification, drift prevention). It is deliberately *not* the claim that a human
author would have no reason to follow them.

It is a **named subset of existing rules, not a family.** There is no `KERN-*` and there will not be:
"one rule, one ID" forbids a second family that restates rules defined elsewhere, and the kernel table is
rows of citations. The build enforces that: a definition line inside the kernel block fails, as does a
malformed or duplicated row, or a row citing an ID no rule defines — with unit tests for each failure
mode (`npm run check:rules`) rather than a ritual of breaking the docs on purpose. `rules.md` marks the
nine from that same block, so membership has one source and a change to it lands as a diff in a generated
file.

**"Kernel" does not mean "most important."** `[TRUST-1]` matters more to a running system than any of the
nine. The classification answers *why Coral imposes a rule, and at what strength*, and an unmarked rule
is not a weaker one — once a project has adopted the layer that contributes it, it binds exactly as hard.
(That last clause is `[VER-6]`'s doing, further down this entry: at the time the kernel landed, every
non-kernel rule was assumed to bind every project.)

**`[MODEL-1]`'s contract line was missing `adapter`, and that one is not cosmetic.** The canonical
definition has named five categories since `[MODEL-4]` landed in 0.6.0. The Agent Execution Contract in
`ARCHITECTURE.md` still said *"a slice, a crosscut, the composition root, or a published contract"*.
`CONVENTIONS.md` promises the contract is the **complete** normative surface — an agent may load only
that — so an agent doing exactly what Coral invites it to do was given a four-category model and no
legitimate home for infrastructure behind a slice-declared port. The two now agree. **Clarification, not
a tightening:** the rule already required five, and `rules.md` (generated from the contract) picks the
correction up.

Two more copies of the same adapter drift: `ARCHITECTURE.md` said `CONVENTIONS.md` defines "the seven
nouns" while listing eight, and `README.md` pointed at the site's "four kinds of code" section, which has
been *The five kinds of code* since 0.6.0. The historical mentions in this changelog and in
`examples/go-api-slice.md` describe the pre-adapter taxonomy accurately and are left alone.

**Every rule now names its ownership layer, and the build enforces it. Minor under `[VER-2]`:
`[ORCH-4]`, `[ORCH-5]` and `[ORCH-6]` are loosened in *applicability*.** No rule was added, tightened, or
retired, no rule's wording changed except a sentence reordering in `[ROOT-3]`, no ID moved document, and no
enforcement class changed — `rules.lock` is byte-identical.

**What was loosened, precisely.** `[ORCH-4..6]` were unscoped `[review]` rules in `SYSTEM.md`'s Agent
Execution Contract, and that contract is the complete normative surface of the document — so an agent
loading it was told the harness rules bind every system. They now sit under
`<!-- coral:scope:runtime-agent -->` and apply only where the runtime-agent profile is selected. A system
composed of ordinary apps, with no model choosing which capability to call, previously had three `[review]`
rules to answer for and now has none. The statements are unchanged. **The set of projects they bind is
smaller**, and `[VER-2]` makes loosening a rule a minor.

Nothing else moves conformance. The appendix contracts gained scope markers too, but an appendix was
always conditional on being that app type — `CONVENTIONS.md` has said since 0.5.0 that building a CLI
means loading the spine's contract *and* `appendix/cli.md`'s — so those markers document an existing
scope rather than change one. Reclassifying `[SCOPE-1]`, `[SCOPE-2]` and `[SCOPE-4]` as framework
governance changes nothing a project is audited against: all three are `[guide]`, in no contract, and
`[guide]` was never a pass/fail gate. Naming `[AGENTIC-*]` a profile rather than a sixth app type does not
add `[BE-*]` to an agentic backend either — a backend was always a backend, and nothing in
`appendix/backend.md` ever excused an app for also calling a model. What changed is that the document set
now says so structurally, instead of leaving it to be inferred from a sidebar heading.

Coral publishes rules for every app shape it covers, and no project is the audience for all of them. A CLI with no runtime model has
no reason to read `[AGENTIC-*]`. A library has no reason to read HTTP status codes. A project that never
edits Coral has no reason to read the rule-numbering discipline. Left unstated they arrive as one set,
and the reviewer's real budget — the `[review]` rules, spent one judgment at a time — goes on rules that
were never about them. Each rule now carries exactly one of six **ownership layers**: kernel, framework
governance, production baseline, app profile, language binding, runtime-agent profile. `CONVENTIONS.md`
gains an [Ownership layers](./CONVENTIONS.md#ownership-layers) section defining them and a
`coral:profiles` registry naming the profiles that exist. `rules.md` replaces its binary **Kernel** column
with a generated **Layer** column and a per-layer tally.

The counts answer to three audiences rather than stacking into one number. **97 rules form the
conformance surface** (kernel + production baseline) — what a codebase is built and audited against before
any profile is added, 69 of them `[review]`. 18 of those 97 are stated at *system* scale in `SYSTEM.md`,
and a repository that ships one app has no channel to version or topology to wire. **9 govern Coral
itself** and sit outside that surface: no application source code satisfies or violates `[VER-2]`. They
are still read during ordinary work — `[AGENT-3]` and `[AGENT-5]` are consulted mid-task — but never as
findings against a slice. The other **72 are opt-in** — 50 `[review]` — and load only where their profile
is selected. **There are no language-binding
rules**, and the empty layer is left empty. Every Coral rule is stated in language-neutral terms today,
and the Go and Python worked examples illustrate neutral rules rather than binding them.

**Ownership is a separate axis from enforcement**, and no enforcement class moved. `[CLI-6]` is
`app profile · cli` *and* `[auto]`. `[CLI-9]` is `app profile · cli` *and* `[review]`. Ownership says who
must load a rule. The class says how it is checked once they do. A narrow layer is not a weak one: once a
profile is loaded, its rules bind exactly as hard as the baseline's.

**Kernel membership did not move and did not gain a second home.** It is still read from the
`coral:kernel` block and nowhere else, which is why kernel rules carry *no* inline tag: one there would be
a second membership registry. The build fails in both directions — a tag on a kernel rule, and a rule
dropped from the kernel table without gaining one.

Three classification decisions worth recording, because none of them follows from the file a rule sits in:

- **`[SCOPE-1]`, `[SCOPE-2]` and `[SCOPE-4]` are framework governance**, not architecture, despite living
  in the app spine. They state where Coral applies and which document owns what happens after a split.
  None constrains application source code, which is the test.
- **`[ORCH-4]`, `[ORCH-5]` and `[ORCH-6]` are the runtime-agent profile**, and they **stay in
  `SYSTEM.md`**. `SYSTEM.md` says in prose that the harness guardrail is stated there so that it does
  not depend on an ADDENDUM. Moving a `[review]` safety rule into a document that carries no stability
  promise would reverse that for a filing convenience. What did need fixing was the *loading*. An Agent
  Execution Contract is the complete normative surface of its document, so listing `[ORCH-4]` beside
  `[CHAN-1]` told an agent that runtime-agent orchestration binds every system. Contracts now mark their
  opt-in groups with a `coral:scope` marker. Every appendix contract opens with its profile, and
  `SYSTEM.md` scopes the three in place.
- **`[ROOT-3]`'s sentences were reordered.** Its opening sentence was *"For a library, the consumer is
  the composition root"*, and `CONVENTIONS.md` says the first sentence of a rule **is** the rule. By
  Coral's own convention, a library rule was therefore sitting in the universally-loaded spine. The
  general statement now leads, and the library is the illustration. Same two facts, same `[guide]` class,
  same ID: prose that leaves conformance unchanged.

`[AGENT-1]`, `[AGENT-3]`, `[AGENT-5]`, `[VER-1]`, `[VER-2]` and `[VER-4]` are framework governance, as
expected — each governs Coral's own interpretation, versioning, or adoption rather than any application.
`[AGENT-2]`, `[AGENT-4]`, `[VER-3]` and `[VER-5]` remain kernel.

**The six-layer taxonomy is registered in `CONVENTIONS.md`, not in the tooling.** `CONVENTIONS.md` says
it is authoritative for the ownership layers, and it now is. A `coral:layers` block records each layer's
name, its tag form, whether a contract must scope it, who reads it, and why it exists. The build parses
that rather than carrying a second copy. Renaming a layer, adding a seventh, or switching one between
`unscoped` and `profile-scoped` now moves the tooling with it. Before, all three would have left every
check passing against a vocabulary the documents no longer used. Rule *membership* is unchanged and stays
where it was: kernel membership in `coral:kernel`, each non-kernel rule's layer inline on its own
definition, and the concrete profiles in `coral:profiles`.

Each layer also declares its **surface**, which is `conformance`, `governance` or `opt-in`. That is what
`rules.md` groups its three subtotals by. That column, and not the layer's tag, is what keeps the totals
correct. Renaming `{governance}` moves a tag, and the nine rules stay in the governance group because the
row still says so. The surface vocabulary is the one closed part of the taxonomy, because the index
writes a different sentence about each and a fourth would be one it silently omitted. Kernel rules take
their label, surface and scope from the tagless row rather than having them rebuilt in code, and the
generated index refuses to render if the three surfaces do not cover every rule.

Surface and contract scope are separate questions that share one dimension, so the build refuses a row
where they disagree. An `opt-in` layer is `profile-scoped`, and every other surface is `unscoped`.
`opt-in | unscoped` would have `rules.md` call a layer optional while the contract gate accepted its
rules as unconditional. That is the split this classification exists to close, arriving through the
registry.

A layer that takes profiles is necessarily `opt-in` too, and the build says so. A family declared on a
conformance surface would have the index count its rules before any profile is selected, while the
registry put them in a document only a selecting project reads. A fixed tag may still be opt-in, and
`runtime-agent` is that case.

**Both markers are metadata in a slot, and the slot ends where the statement begins.** The parser used
to scan a whole definition line for anything brace-shaped, which reserved ordinary API notation. A rule
saying ``use `{id}` as the path placeholder``, or naming the route `/widgets/{id}`, was read as carrying
a second ownership tag. After the statement begins, braces are content. Inside the slot the reservation
stays absolute. A tag-shaped span there is metadata whether or not it was meant as one, which is what
keeps "exactly one tag" checkable. The slot is ordered as the documentation says it is
(*ID → enforcement class → ownership tag → statement*), and the generated index now removes exactly the
metadata spans, so a `[guide]` rule that explains `{id}` keeps the `{id}` in its own one-line statement.
The **enforcement class** obeys the same boundary. It is read from the slot, so a rule that discusses
`[review]` in its prose neither gains a second class nor supplies a missing one out of its own sentence.
The second direction was the bypassable one.

**The profile-home check runs both ways now.** It already kept an `{app:cli}` rule out of a spine. It now
also keeps a non-CLI rule out of `appendix/cli.md`. A `{baseline}` rule defined in a profile's document is
classified correctly and still invisible to everyone who does not select that profile. A `[guide]` rule
appears in no Agent Execution Contract, so contract scoping cannot catch it. The check covers definitions
only. Citing a spine rule from an appendix is how an appendix is meant to refer outward.

The parser gained one fix this needed: **a rule definition inside a fenced code block is an illustration,
not a definition.** `CONVENTIONS.md` now prints an example definition line, and the registry is
first-definition-wins across a fixed document order. Without the fix, that example silently became the
definition of `[CLI-6]` and moved the rule to another page. That is the failure `CHANGELOG.md` caused
once already, arriving from a direction a file exclusion cannot cover. Opening and closing fences are
matched separately, per CommonMark. An opener may carry an info string and a closer may not, so
```` ```yaml ```` opens a block rather than closing one, and a nested fence inside a longer one stays
content.

**Ownership became part of the rule, not a lookup beside it. Patch-level: no rule was added, tightened,
loosened, or retired, no ID or enforcement class moved, and no rule changed layer.**

The classification above was correct and awkwardly held. A rule was `{page, line, class, tags}`, and its
resolved layer lived in a separate `Map<ruleId, layer>`. A consumer that had a rule therefore did not yet
know what the rule belonged to. It had to call five parsers in the right order and keep the second map
alongside. `.vitepress/config.mjs` did that, `scripts/rules-index.mjs` did it again, and the index
generator did it a third time on rules it had already been handed. That is four compositions of one fact,
and the classification was only ever as single-sourced as the least careful of them.

There is now one canonical rule model. `loadRuleModel()` parses the definitions, the ownership taxonomy,
the kernel block and the profile registry, resolves every rule, and returns rules that carry their own
`scope` of `{kind, profile, tag, label, surface, contractScoped}`. `[CLI-6]` is kind `app-profile`,
profile `cli`. `[MODEL-1]` is kind `kernel` with no profile and no tag, resolved from the kernel block as
before. A rule the model cannot resolve is returned without a scope **and** with a build error, so
nothing falls back to the baseline. Contract scoping reads the scope off the rule, and the layer lookup
it used to need is gone rather than kept for compatibility.

**The taxonomy now states each layer's machine key.** The `coral:layers` block gained a **Key** column
holding `kernel`, `framework-governance`, `production-baseline`, `app-profile`, `language-binding` and
`runtime-agent-profile`. That key is what a resolved scope reports. It is stated rather than derived, so
the other columns can still move. Renaming the layer `app profile` to something else is presentation, and
renaming the tag `{governance}` is a tag change. Neither renames the thing a tool switches on. The key is
validated for shape and uniqueness, the set stays open, and a seventh layer is still a seventh row. There
is no list of keys in the tooling to extend beside it. Adding a key is supported. Changing a published
one is a compatibility break for anything switching on it, including for a layer that currently has no
rules, and the build holds every published key in place.

**`rules.md` gained a `Rules by scope` section.** The page's tables were grouped by defining document,
which answers *what is in `SYSTEM.md`* rather than *which layer owns this rule*. The second is the
question ownership was added to answer. The same rules are now also listed grouped by layer, in registry
order, with a subsection per profile, generated from the canonical model. It is compact by design: ID,
class and defining document, with the statements left where they were. The section states explicitly that
ownership is **one** applicability axis. Production-baseline rules are still narrowed by app scale
against system scale, so a group there is not a load set. The document-oriented tables are unchanged, and
`rules.lock` is byte-identical. Ownership stays authoritative in the definitions, the kernel block and
the taxonomy, and the lock stays the append-only record of published IDs and classes.

**A project generates one file and an agent loads only that. Patch-level: no rule was added, tightened,
loosened, or retired, and no ID, class, ownership layer or scale moved.**

Applicability answered *which rules apply*. Nothing answered *how the agent gets them*. The normative
content is spread over `CONVENTIONS.md`, `ARCHITECTURE.md`, `SYSTEM.md`, one appendix per profile, and a
generated index, and most of it applies to no given project. An agent handed the repository therefore
redid the selection from prose every session, which is the inference `[VER-6]` exists to end. `npm run
contract:generate -- --project <dir>` now writes **`CORAL-CONTRACT.md`** into the project. It holds every
applicable `[auto]` and `[review]` Coral rule stated once, plus the project's own accepted exceptions and
extensions, and nothing else. `CORAL.md` stays the only file a project writes by hand. The contract is
generated and regenerated, never edited, and there is no second manifest.

**It is a serialization layer over the existing resolvers, and adds no applicability rule of its own.**
`loadRuleModel()` still owns the rule set, `resolveAdherence()` the declaration, `resolution.selected` the
selection after version, ownership and scale, and `extractStatements()` the canonical sentence of a rule.
The generator inspects no tag, no contract-scope marker, no document name and no profile registry. A
second implementation of the selection would be a second answer to *what applies here*, which is the
failure the applicability pass was written to close.

It does make one judgment, and it is a distinction the model did not previously have to state.
`resolution.selected` answers *applicable*, which is **not** the same question as *normative*. A `[guide]`
rule can be applicable and is still rationale rather than instruction. It appears in no Agent Execution
Contract, and is never reported as a violation. Guides are therefore filtered out of the contract, using
`isNormative()` on the rule model rather than a class list spelled out a fourth time. `[auto]`, `[review]`
and `[guide]` are now named constants there. The definition parser, contract-completeness Gate 3 and the
generator all read the same one.

**Absence is the property the file is for.** A scale, layer or profile the project has not adopted leaves
*no trace*: no rule, no heading, and no "backend: not selected" line. A line naming an unadopted profile
is a rule surface arriving through a heading. The generated prose keeps the two reasons for absence
apart. An `[auto]` or `[review]` rule missing from the file does not apply to the project. A `[guide]` may
belong to an adopted scope and is omitted because it is not normative. Saying "every Coral rule missing
from this file is inapplicable" would be false about the distinction the generator rests on.

An **exception is a path decision, not a deletion**. The excepted rule stays in the rule list, since it
still binds outside its subtree. The decision is recorded separately with its scope and whatever
`reason`, `decided_by`, `decided` and `revisit_when` the record carries. That is enough for an agent
under that path to recognize a settled decision and stop re-raising it. Paths render as subtrees, never
as globs, because `[VER-5]` paths are not a pattern language.

Output is **deterministic**: no timestamp, sorted by rule ID and then by path, and byte-identical when a
declaration is reordered without changing its meaning. A contract is therefore reviewable in a diff. The
ordering is total down to the rendered text of a decision, because `(path, rule)` is not a key. Two
exceptions may name one rule at one path with different metadata, and a stable sort over an equal key
would let the YAML's order reach the bytes.

**The generated document's structure is the generator's, never the project's.** `[VER-5]` puts no grammar
on a `reason` or a `statement`, and a YAML block scalar makes a multi-line value ordinary. Interpolated
raw, a `statement` whose second line reads `## Accepted exceptions` invents a section in the one file an
agent is told to trust. Record values are collapsed to a single line, and a leading block marker is
escaped, so no word is dropped and no project string can open a heading, a list item or a rule entry.
Paths are rendered as code spans that survive a backtick in a directory name. One path form is now refused
upstream instead: **an entry path may not contain a line break or a control character**. That stands on
the same ground as the glob refusal. A path is written, printed and rendered on one line, and one that
cannot be shown without changing what it names is a path nothing can check. It is checked against the
string as written, before the trim. `internal/billing\n` must not be quietly resolved as
`internal/billing`, which is the silent renaming the refusal exists to prevent rather than an instance of
it being caught.

Generation **fails closed**, and that is a claim about the destination and not only about the return value.
An invalid rule model, an unparsable record, an unregistered profile, an unknown scale or a target-version
mismatch produces an error and *no file* — never a partial contract, never a fallback to every Coral rule,
never the diagnostic selection an invalid resolution carries. **A failed regeneration also removes the
contract the previous run wrote.** That failure only appears on the second run: yesterday's contract, a
declaration edited into something that does not resolve, and an error printed beside a file that still
claims to be the project's complete normative surface — the operator is told and the next agent is not.
Only a file this generator produced is removed, and *produced* is decided by a machine marker —
`<!-- coral:generated-execution-contract -->` on the second line — rather than by the title above it. A
heading is not provenance. `--out` names any destination, and a human's note about a contract may
legitimately open with that line, so removal requires the exact preamble. Recognition tolerates line
endings even though the output does not use them. The contract belongs in version control, and a
repository configured for CRLF checks it out with `\r\n`, which a byte comparison would stop recognising
as the generator's own file. Ownership governs REPLACEMENT as well as removal, because the gap is
symmetrical. A destination that exists and carries no marker is refused rather than overwritten, with no
`--force`.

Failures on the way IN belong to the same lifecycle: a Coral checkout that cannot be read, an unreadable
`CORAL.md`, and a document removed mid-read. Each is reported in the problem list rather than thrown, and
each still clears a stale contract from the destination, because an exception escaping the generator
would skip the file boundary where the guarantee lives. Where a defect *does* escape, it is rethrown
rather than converted into a problem-list entry, and if the cleanup failed too then both facts reach the
caller. The reserved-output-name refusal ignores case, since `coral.md` and `Coral.md` name the same file
as `CORAL.md` on Windows and on a default macOS volume.

A successful run publishes by writing beside the destination and renaming onto it, so the destination
holds the old contract or the new one and never half of either. A filesystem error is reported through
the same problem list as a configuration error rather than thrown. The temporary artifact is created
**exclusively**, under an unpredictable name. The first version used `.<name>.<pid>.tmp`, which is
guessable, so a file already sitting there was truncated by the write and then deleted by the error path.
That is the destination's ownership rule, missing from its sibling. Cleanup now removes only what the
invocation itself created, and the random name never reaches the Markdown, so output stays
byte-identical. `--out` refuses a destination named `CORAL.md`. The record is the editable source and the
contract is derived from it, and writing one over the other destroys the decisions the contract is made
of.

Acquiring the release a project targets is explicitly not solved here. A mismatch is refused with the
existing version-first semantics. What did change is that the invocation says so. The generated header
names the Coral version the checkout must describe, and states that the command runs from that checkout,
with `--project` naming the consuming repository. Coral supports projects that are not Node projects, so
"run `npm run contract:generate`" had to say where. It also qualifies the `--out` case. A contract kept
somewhere other than the default `CORAL-CONTRACT.md` has to be regenerated with that same destination.
Otherwise the bare command writes a second contract at the default location, and leaves the one being
read stale. The qualification is static, because an absolute path in the Markdown would make the file
machine-specific.

**The rule model always comes from the checkout that is executing, and there is deliberately no flag to
move it.** A `--coral <dir>` reads like the obvious way to generate for another release, and it is the
thing `[VER-3]` forbids. A release is not only its documents. The applicability resolver, the record
schema, the selection algebra and the generator are the other half. Pointed at an older tree, a newer
checkout builds a model that truthfully reports the older version, passes the target check against a
record naming it, and then resolves that record under the *newer* release's applicability semantics.
Every version gate in the system is satisfied, and the answer comes from the wrong Coral. Generating for
another version is what it always was: check out that version and run its own `contract:generate`. The
parameter survives one level down, in `writeExecutionContract()`, because the synthetic tests build
fixture trees. What is not offered is one release's implementation against another release's
documents.

**One `CORAL.md` record that resolved before is now refused: an exception naming a `[guide]` rule.** There
is nothing for it to excuse, because a guide is in no contract and is never a finding. The entry
therefore recorded a deviation from a rule nobody could have been in breach of, and it would have been
invisible in the one place it mattered. It would have been either dropped from the generated contract, or
carried there against a rule the contract does not list. It is now a reported problem, checked before the
stale-entry test, so the message does not advise adopting a layer that would change nothing. The resolver
itself is unreleased and ships in this same batch, so no released Coral accepted such a record, and no
existing project's target is affected.

**The production baseline is separated from the Coral kernel in the documents, not only in the model. No
rule changed.** This is a documentation and model-boundary change: **no rule ID was added, retired,
reclassified, or restated**, no enforcement class moved, no ownership tag moved, no architectural scale
moved, and no rule's normative first sentence was edited. The same `CORAL.md` resolves to the same set of
applicable rule IDs before and after, because applicability was already decided by the resolver from
`scope.kind` and `scale` and never by document layout. `rules.lock` changes only in its third column,
which records where a rule is **defined**: seventy rules moved page, and none changed ID or class.

The applicability model was already correct. The kernel applies implicitly, `production-baseline` is
opt-in under `[VER-6]`, and a generated `CORAL-CONTRACT.md` carries only the applicable surface. The
document structure was not. `ARCHITECTURE.md` held five kernel rules and seventy `{baseline}` ones in
twenty-two interleaved sections, so "read the Coral app spine" meant "read the production baseline".
General production-engineering policy therefore read as a *consequence* of the agents-write /
humans-review operating model: the recommended error-category vocabulary, transaction scope, retry
semantics, cache invalidation, concurrency strategy, forbidden package names, and trust boundaries. It is
not one. Its
justification survives a human-authored codebase, which is why it is an opt-in layer.

- **[`PRODUCTION.md`](./PRODUCTION.md) is new** and holds the app-scale production baseline: all seventy
  `{baseline}` rules previously defined in `ARCHITECTURE.md`, with the commentary needed to understand
  them, its own Agent Execution Contract wrapped in a single `coral:scope:baseline` marker, the change
  algorithm, and the per-rule Tier 1 enforcement mapping.
- **`ARCHITECTURE.md` is now the kernel-facing app architecture**: `[MODEL-1]`, `[BOUND-2]`, `[XCUT-1]`,
  `[COMPOSE-1]`, `[TEST-1]`, the `[SCOPE-*]` governance rules that state where Coral fits, the shape of an
  app, the operating model, and the enforcement philosophy. Its contract is five lines and carries no
  scope marker, because every line in it binds without being adopted.
- **`SYSTEM.md` keeps its rules and its scale**, and now says which layer each section belongs to.
  `[CHAN-*]`, `[ORCH-1..3]` and `[SYS-TEST-*]` are labelled the production baseline at system scale.
  `[ORCH-4..6]` are labelled the runtime-agent profile. The document states in both directions that
  **neither adoption selects the other**, and that it holds no kernel rule.
- **Kernel-facing prose no longer smuggles baseline policy.** The site index said "every rule in the set
  traces back" to the agent-author operating model, which stopped being true when ownership layers were
  introduced. That causal claim is now made about the kernel alone. The audit went further than the rule
  definitions, because a core document can teach optional policy without defining a rule.
  `CONVENTIONS.md`'s **vocabulary table** now defines the eight nouns without importing the discipline
  around them. A crosscut is "one definition rather than a copy per slice" rather than "injected"
  (`[XCUT-3]`). A composition root is the wiring and bootstrap boundary rather than "thin, no business
  logic" (`[ROOT-1]`). A channel is the pathway and its contract rather than "the only coupling,
  versioned, in one of three forms" (`[CHAN-1]`, `[CHAN-4]`, `[CHAN-2]`). A note under the table names
  those rules as baseline. The **canonical slice** no longer opens "everything else in this document set
  exists to make code look like this". The kernel shape is stated in one sentence, and the listing is
  labelled as how a project that has adopted the baseline writes a slice, with each of its five
  illustrated properties attributed to the rule that requires it. **Placing new code** separates
  `[MODEL-1]`'s "there is no sixth category" from `[BUCKET-1]`'s prohibition, and the
  three-rules-at-every-scale list no longer states `[CHAN-1]` and `[CHAN-3]` as universal.
  `ARCHITECTURE.md`'s category table and its "anatomy of one slice" diagram are labelled the same way.
  `index.md` and `README.md` no longer present forbidden buckets, channel forms or the no-shared-database
  rule as unconditional consequences of adopting Coral.

  A second pass closed the subtler half of the same leak: **the vocabulary itself was still defined in
  terms of optional policy.** `adapter` was "the infrastructure mechanics behind a port *a slice
  declared*, implementing that interface rather than defining it", which is `[MODEL-4]`. `composition
  root` was "where crosscuts are constructed and handed to slices", which is `[XCUT-3]`. That matters more
  than ordinary prose, because `[MODEL-1]` is **kernel** and requires every unit of code to be one of the
  five categories. A category defined by baseline policy therefore makes that policy binding without being
  adopted. The nouns are now layer-neutral in `CONVENTIONS.md`, in `ARCHITECTURE.md`'s `[MODEL-1]` table,
  in the placement decision tree, and in `index.md`'s "five kinds of code", each followed by an explicit
  table or note attributing the discipline to the rule that carries it. The operating-model section no
  longer says "the whole document set is designed around this division of labour" and "every constraint
  earns its place" by it. That claim is scoped to the kernel, with the other 169 rules attributed to the
  software, the app shape or the runtime model instead. `index.md`'s adopted-baseline disclaimer moved
  **above** the worked directory layout, so a reader meets it before the layout rather than after.

  A last pass separated **ownership from layout** on the front door. `index.md` said the alternative, "all
  the request handlers in one directory, all the database code in another", is something "Coral does not
  do". `README.md` said a capability's files sit together "rather than being spread across a `handlers/`,
  a `services/` and a `repositories/` directory". The kernel says neither. `[BOUND-2]` and `[MODEL-1]`
  govern *ownership* and *classification*. The physical organization is production baseline: package
  naming (`[MODEL-2]`), directory structure (`[STRUCT-*]`), and no catch-all buckets (`[BUCKET-*]`). Both
  pages now state the ownership principle unconditionally, and attribute the layout policy to the layer
  that carries it. `index.md` also no longer says "every Coral codebase has" all five categories.
  `[MODEL-1]` fixes a classification *space*, so every unit of code fits one of the five, and an app need
  not contain an instance of each. The same correction is made in `CONVENTIONS.md`, whose
  comparison-table header no longer calls its rules "optional" while one of them (`[XCUT-1]`) is
  kernel.

  Finally the **slogans**, which is where the leak had been longest. `index.md`'s hero read *"Code grouped
  by what it does, not by what kind of code it is"*, and both front pages opened with *"one capability,
  owned end to end, **in one place**"*. That is a physical-grouping claim used as the definition of Coral,
  and one a kernel-only project need not satisfy. The unconditional principle is now **one trigger, one
  owning capability, end to end**, in the hero, in `index.md`'s organising-principle sentence, and in
  `README.md`'s opening. The grouping line is kept, and moved into the production-baseline paragraph it
  belongs to, under the heading claim that *ownership is not the same as physical colocation*. The
  kernel's defended **locality** property is restated the same way, with the baseline named as the layer
  that turns ownership into colocation.

  The four operating-model properties themselves were the last thing to correct, because they are the
  kernel's own rationale and two of them described the shape produced *after* adopting the baseline.
  "Deterministic placement: 'where does this go?' collapses to 'find or make the feature package'" made a
  `[STRUCT-2]` container part of a kernel property. It now collapses to *"which of the five roles owns
  it?"* (`[MODEL-1]`), with the mapping onto packages and directories named as baseline policy. "A slice
  owns everything it needs" and "everything a change needs is owned by one slice" overstated `[BOUND-2]`,
  and Coral's own model contradicts them. A crosscut is a concern several slices need, and `[COMPOSE-1]`
  exists so a slice can consume another's published capability. The property now says a slice owns the
  complete behavior *specific to its trigger*, with what it needs from outside itself explicit through
  `[XCUT-1]` and `[COMPOSE-1]`. The defended property becomes "one slice is the clear owner of a trigger's
  behavior". The bounded-change property no longer implies a crosscut or contract change is illegitimate.
  Self-verification attributes its system-scale form to `[SYS-TEST-1]` rather than presenting it as a
  kernel requirement, because `SYSTEM.md` holds no kernel rule. `CONVENTIONS.md`'s remaining unqualified
  references to feature packages are scoped to the baseline in the same pass.
- **Navigation makes the subordination visible.** The sidebar groups pages as *Coral core — applies to
  every Coral codebase*, *Production baseline — optional, adopted explicitly*, *The System — optional, at
  system scale*, and the two profile groups, so the production baseline cannot read as another name for
  Coral.

**A structural guard keeps it that way.** `CONVENTIONS.md` gains a **core-document registry**
(`coral:core`) naming the pages a project reads before adopting anything — today `CONVENTIONS.md` and
`ARCHITECTURE.md` — and the build refuses any rule defined in one of them whose ownership layer has the
`opt-in` **surface**. It is stated in terms the layer registry already owns, so the tooling holds no
opinion about which layer the production baseline is and carries **no second list of rule IDs**; a new
opt-in layer is covered without an edit, and a new core document is one registry row. The registry is held
to the same shape as the kernel, layer, scale and profile blocks — exactly one block, prose outside the
markers, and no duplicate or unknown document. A guard whose own source can silently empty is not a
guard. `PRODUCTION.md` is also registered as an app-scale spine, so the existing one-way dependency check
(an app-scale spine never cites a system rule) covers it, and no profile may name it as its home. The
guard catches a misplaced rule **definition**. It cannot see optional policy taught in ordinary prose,
which is why the audit above was done by reading.

**The guard runs in both directions**, because one direction is self-disabling. A core document may define
no `opt-in` rule, and every document that **defines a kernel rule must be core**. Without the second,
deleting the `ARCHITECTURE.md` row would leave the registry non-empty, silently stop the first check
looking at that document, and leave the kernel rules it defines outside the guard with every test still
passing.
That would disable protection for the exact document PO-06 exists to protect. The reverse check is derived
from the kernel block, already the single source of membership, so it introduces no second document list.
The pair is what makes the registry's claim a checked invariant rather than an assertion: *a reader of
these documents has met the whole unconditional surface*. Both directions have synthetic coverage, and the
repository tier now asserts that every kernel rule is defined in a core document. It deliberately does
not require a core document to define a rule. "Core" means a project reads it before adopting anything,
and a page could earn that by holding vocabulary or framing alone. Requiring a rule would turn "a new core
document is one registry row" into a constraint the model does not have.

**Known limitation, recorded rather than fixed: selection independence is not self-containment.** The
resolver is correct and unchanged. Adopting a profile selects no production-baseline rule, and the tests
hold it to that. What the union does not promise is that a selected rule can be *read* without the layers
the project declined, and an audit of every profile statement found that it frequently cannot.

**19 of the 72 app-profile and runtime-agent rules depend on the production baseline inside their own
normative statement**, and every profile is affected: backend 4, web 4, CLI 3, library 3, GitHub Action 2,
and runtime-agent 3. There are two forms:

- **explicit citation.** `[WEB-8]` names `[IDEM-2]` and `[IDEM-4]`. `[BE-3]` names `[XCUT-3]` and
  `[CONFIG-2]`. `[CLI-4]` and `[BE-2]` name `[CONTRACT-1]`. `[CLI-10]`, `[CLI-11]` and `[GHA-10]` name
  `[OBS-2]` and `[OBS-3]`. `[LIB-6]` names `[EFFECT-2]`. `[WEB-1]` names `[BUCKET-1]`. `[AGENTIC-7]`
  names `[STATE-2]` and `[STATE-5]`. `[ORCH-5]` names `[CHAN-1]`, and `[ORCH-4]` and `[ORCH-6]` depend on
  `[CONFIG-1]` and `[SYS-TEST-1]` in their commentary.
- **assumed concept.** `[BE-5]`, `[WEB-9]`, `[GHA-9]` and `[LIB-8]` say slices raise *the taxonomy* and
  map `category`, but the taxonomy is `[ERR-1]`. A project adopting `app-profile: [backend]` alone is
  told to raise a taxonomy it has selected no definition of.

**Those four were repaired later in this same batch**, by the error-model entry above: `[ERR-1]` is now a
kernel rule, so a profile that renders errors rests on a model every Coral project already owes. The
explicit-citation form is untouched, and the gap below is the general one.

This is therefore a **composition-model gap, not something specific to the runtime-agent profile**. Coral
has no way for a rule to say *I refine `[CONTRACT-1]`*, so a project selecting a refinement is neither
given what it refines nor told the pair is incomplete. Three repairs are possible:

- rewrite the dependent statements to stand alone
- declare them conditional refinements that apply only when their base rule is also selected
- add an explicit dependency relation to the layer model

Each is a **versioned rule or model change** under `[VER-2]`, so none belongs in a documentation pass.
Making one adoption imply another is explicitly **not** a repair. That returns applicability to what
`[VER-6]` was written to end. `CONVENTIONS.md`'s composition algebra records the gap and the options.
`SYSTEM.md` records it where `[ORCH-4..6]` are defined, and recommends taking the baseline alongside the
profile meanwhile.

A related, smaller instance runs in the other direction. `[TEST-1]`, a kernel rule, cites `[BOUND-1]`, now
a baseline `[guide]` rule. It is named in `ARCHITECTURE.md` rather than left implicit.

**`.claude/skills/coral-audit` is made adoption-aware in the same pass.** The skill already read
`CORAL.md` first and refused to audit an undeclared surface. Its front matter and its verdict rule still
defined conformance as a fixed list: no bucket packages, role-revealing names, named and injected
crosscuts, and thin composition. Those are `[BUCKET-*]`, `[MODEL-2]`, `[XCUT-2..3]` and `[ROOT-1]`, all
production baseline. An audit of a project that deliberately declined that layer would have produced
findings against rules it never adopted.

The verdict is now conformance to the resolved surface. Kernel findings always count. Baseline and
profile findings count only where adopted at the relevant scale. Anything a non-adopted layer would have
flagged is recorded in a new **Observations — outside the adopted surface** section, as evidence for the
adoption decision rather than as a violation. `PRODUCTION.md` is added to the authoritative
rule-definition documents, with a note that in a release predating this split the same IDs are defined in
`ARCHITECTURE.md`.

It also separates a rule being **applicable** from a rule being **auditable**. `[AGENT-2]` and
`[AGENT-4]` are kernel and bind every project, and neither is decidable from a repository's final state.
An entry that reads as human-written is not evidence of who wrote it, and a missing `REVIEW:` marker is
not evidence that no ambiguity was escalated. The skill now audits them only where provenance establishes
how the decision was made: commit authorship, review, session history, or an unresolved marker. Otherwise
it reports them as *not verifiable*, which is neither a finding nor an assumed pass, and names them in
the report's audited-surface section beside the layers that were not adopted. For `[AGENT-4]` the
evidence model is split, because the rule reserves both halves. Review or discussion can show a human
**decided**. Only commit provenance can show a human **recorded**. An agent-authored commit of an entry
is a finding however it was reviewed.

Both rules are kernel and therefore always applicable, so "unverified" reaches the verdict. It gains a
fourth value, **indeterminate**, for a repository where nothing diverges among the rules that could be
checked but an applicable rule could not be checked at all. An absence of findings is no longer allowed
to read as `yes`.

Its judge/flag/note rule is made conditional on applicability too. Structure, naming and placement are
judged where a rule in the *selected* surface decides them, and observed rather than judged where the
deciding rule belongs to a layer the project declined. That is the same model as the verdict rule, since
most structural answers are baseline: `[MODEL-2]`, `[BUCKET-1]`, `[ROOT-1]`, `[XCUT-2]`, `[XCUT-3]` and
`[STATE-*]`. Its kernel enumeration is completed to the whole kernel, split by what each is audited against:
source, `CORAL.md`, or the decision trail (`[AGENT-2]`, `[AGENT-4]`).

The **exception instruction in the generated contract** is worded to keep `revisit_when` usable. An
earlier draft said "do not raise it again", which settles an active decision, and also tells the agent to
ignore the one field whose purpose is to bring the decision back. The contract now says three things
instead:

- While the exception is applicable, do not report the underlying rule as an unresolved violation, and do
  not reopen the decision.
- If its `Revisit when` condition has been met, surface the exception for human re-evaluation rather than
  treating the decision as permanent.
- Outside the path the Coral rule applies normally, which is why it is still in the rule list.

---

## 0.6.0 — 2026-08-18

**A consolidation pass: the rule set now agrees with itself and with its own examples.** Four rules are
**added**: `[MODEL-4]`, `[BE-8]`, `[VER-5]` and `[AGENTIC-13]`. Under the `0.y.z` clause that makes this a
**minor** rather than a major. Nothing was retired. Several rules are **loosened** (`[MODEL-1]`,
`[STATE-5]`, `[WEB-4]`, `[SYS-TEST-2]`) or **clarified** (`[BE-1]`, `[BE-6]`, `[BE-7]`, `[CHAN-10]`,
`[LIB-11]`, `[STRUCT-2]`), and one `[guide]` default is **reversed** (`[WEB-2]`/`[WEB-6]`).

A review of the whole set against itself drove the pass. Most of what it found was not a missing rule but
a **claim the documents made and did not keep**: a taxonomy that declared itself closed while an official
example carried a counter-example, a status map missing the two statuses every backend returns, and a
dependency direction stated twice and enforced nowhere. Four of the six build gates that existed could
not catch any of them, which is why two more now exist.

**`[MODEL-4]` — `adapter` is a category, and `[MODEL-1]` now names five.** `[MODEL-1]` claimed "there is no
fifth category. Something that is none of these is a forbidden bucket," while
[`examples/go-api-slice.md`](./examples/go-api-slice.md) carried a deliberate counter-example: its `store`
package was "deliberately not in this table," being "neither a crosscut nor a bucket." One of the two had
to be wrong, and it was the closure claim. `[MODEL-4]` names the missing member and gates it with the
interface-ownership direction `[STATE-2]` already defined — the slice declares the port, the adapter
implements it, the arrow runs adapter → slice. Reverse the arrow and it is still the `repository` layer
`[BUCKET-1]` forbids. **What you must now satisfy:** an adapter holds no application behavior, and is
named for the infrastructure it speaks to rather than a role. The vocabulary is eight nouns, not seven.

**`[BE-8]` — `401` and `403` are specified.** The six-category taxonomy has no `unauthenticated` or
`forbidden`, and `[BE-5]`'s status map ran 400/400/404/409/503/500 — so the two statuses every backend
returns were produced by code no rule described. They stay *out* of the taxonomy, because a slice cannot
raise what the boundary already decided. `[BE-8]` fixes the shape instead: `401` unauthenticated, `403`
authenticated but without the capability, and `404` for a scoped query that matches nothing. "Exists but
is not yours" must be indistinguishable from "does not exist." `[ERR-1]` now states that the omission is
deliberate rather than leaving it to be inferred. `[BE-6]` is **clarified** in the same pass: coarse
capability authorization at the boundary, and resource-level authorization with the state it protects,
which is what its own WHERE-clause requirement always did.

**`[VER-5]` — exceptions become machine-readable.** A `CORAL.md` exception was prose, so `coral-lint` had
no way to honour one. An approved `internal/models` package failed the gate on every run, forever, and a
register nobody can act on stops being believed. Exceptions and extensions now go in a parseable block
naming the rule ID and a **scoped path**: `internal/models`, not `**`. `coral-lint` does not read it yet
and says so under `--coverage`. The format has to exist before the tool can honour it.

**[`examples/backend-review.md`](./examples/backend-review.md) stops excusing an `[auto]` rule.** It said
`models` and `utils` trip `[BUCKET-1]` "*by name*", and that "renaming would be cosmetic". That is an
official example teaching that a blocking rule is negotiable whenever compliance looks like tidying. It
now separates the two claims that were fused: the rule **is** violated, **and** the correct owner cannot
be read off the repository. That combination is an escalation (`[AGENT-2]`, `[AGENT-4]`), and then a
recorded exception (`[VER-5]`) if the team keeps the layout. It is not a pass.

**A sixth build gate: the app spine cites no system rule.** `CONVENTIONS.md` states the one-way dependency
twice: "the app spine **never** cites a system rule, so the core app model stays independent of system
concerns". Nothing verified it, so `ARCHITECTURE.md` had been citing `[ORCH-1]` in its `[SCOPE-3]`
commentary for as long as that rule has existed. The citation is removed, and the claim is now checked.
An unenforced claim decays in a predictable way. A cross-reference reads as helpfulness, and the cost
appears later, when a reader of the app spine cannot finish a rule without loading the document the spine
is supposed to be independent of. "System rule" is derived from the registry, meaning the rule is defined
in `SYSTEM.md`, so a new system family is covered automatically. Family wildcards like `[ORCH-*]` still
work, because pointing at a family is how `[SCOPE-4]` intends the spine to refer outward. Appendices stay
exempt by design.

One further correction: the Tier 1 table claimed "one per `[auto]` rule" while listing the eleven defined
in `ARCHITECTURE.md`. That was true of this document's rules, and misleading about the other seventeen,
which live in the appendices.

**`[CHAN-10]` — "cross-app reads are eventually consistent" was not true.** A synchronous read from the
app that *owns* the data may be strongly consistent according to that app's own model, so the blanket
claim taught agents to add reconciliation to reads that never needed it. What the channel never provides
is **atomicity across owners**: two apps, two transactions, and no snapshot spanning both. The rule now
says that instead. It also notes that event and message channels are additionally eventual by
construction, which is a property of those forms and not of every channel.

**`[SYS-TEST-2]` — executable compatibility verification, with consumer-driven contracts as one technique.**
The rule mandated CDC while `[SYS-TEST-4]`, on the same page, already called a schema registry "the
event-shaped form of the same idea". The spine therefore mandated one technique and endorsed another. The
requirement is now the property: an artifact that executes, passes or fails, and is wired into the
producer's release gate. CDC remains the reference technique. Schema-registry compatibility checks,
provider contracts, protocol conformance suites, and generated client/server compatibility tests are
equally valid per relationship. A documented schema nobody runs is still not verification.

**`[BE-1]` — the route is the trigger, not the definition.** The statement led with "one slice per HTTP
route" while its own commentary said to map by capability and effect, "not by URL spelling." It is now
stated as one slice per business operation, which settles the two cases route-counting gets wrong. Two
routes that are the same operation, such as a legacy alias or a second mount point, are one slice with two
triggers. One route dispatching on a body field into two different operations is two slices.

**`[BE-7]` — the versioning *strategy* is the invariant, and the URL prefix is the default.** The
statement read as though `/v1` were architecture, while the commentary already said "the spelling is a
default, not architecture" and allowed header or media-type versioning. The rule now requires picking one
strategy and applying it system-wide, with the URL prefix as the default. That is what it always meant,
and it removes the need to record a `CORAL.md` exception for a choice that was never a violation.

**`[LIB-8]` / `[LIB-11]` — a library's errors read in its own vocabulary.** `[LIB-8]` required "typed
taxonomy errors" without saying which half a consumer branches on, which read as Coral asking a codec
library to describe its domain in six words chosen for applications. The domain identity is primary: the
`code` and the typed sentinel, such as `ErrUnsupportedCodec`. The `category` travels with it as the
routing hint that saves every consumer from writing a mapping table per library. `[LIB-11]` is
**clarified**: a changed `category` is breaking on a code you already ship.

**`[AGENTIC-13]` — side-effect replay protection, which `[AGENTIC-8]` did not provide.** `[AGENTIC-8]`
deduped a mutating agent "by storing the first result keyed to the request." That makes the handler
*answer* consistently. It does not make the agent's *actions* happen once. The agent calls `chargeCard()`,
the charge succeeds, and the process dies before the result is stored. The dedupe key was never written,
redelivery re-runs the turn, and the card is charged twice, with `[AGENTIC-8]` satisfied at every instant.
Every side-effecting tool now carries its own key, natural key, or action ledger. The ledger's ordering is
part of the rule: record intent, act, then record outcome. A ledger written only on success cannot
distinguish "never happened" from "happened, and the process died before writing it down." **What you must
now satisfy:** a mutating agentic app needs both layers, not one.

**`[AGENTIC-5]` — gating becomes risk-based and policy-bounded.** The blanket form ("irreversible → a
human confirms") reads stricter and is weaker. An agent that needs a click per write is not autonomous, so
a team that needs autonomy reclassifies its writes as reversible. The gate then blocks nothing while still
looking like a control. High-risk, privileged, irreversible, or user-visible actions still require
approval **unless pre-authorized within bounded policy**. Bounds are values such as a spend ceiling, a
recipient allow-list, a limit on how much the action can affect, or an expiry. Two guards keep it
enforceable. The bounds are the harness's, resolved at the root (`[CONFIG-1]`) and never widenable by the
agent they constrain. An action the policy does not classify escalates rather than proceeding. `[ORCH-4]`
and `[ORCH-5]` in [`SYSTEM.md`](./SYSTEM.md) carry the same clause, so the system spine and the addendum
do not disagree.

**`[AGENTIC-10]` — the blanket PII prohibition becomes data governance.** "Keep secrets and PII out of
prompts and logs" was unsatisfiable by construction for the applications most likely to need this page: a
support-triage agent, a recruiting assistant, and a medical scribe process personal information *as their
purpose*. An unfollowable rule is not followed selectively. It is ignored entirely, taking the satisfiable
secrets half with it. Secrets stay **absolute**, because a credential has no reason to be in a prompt.
Personal data is now **minimized, authorized, redacted, retained, and kept off logs and traces by
default**. This also closes one of the appendix's two open slots. *Observability* was blocked on
reconciling "capture every prompt" with `[CONFIG-4]`, and minimization plus redaction plus retention is
that reconciliation. One slot remains: where tool definitions live.

**`[AGENTIC-12]` — model and prompt versions are provenance, not a published contract.** The pin and the
eval gate are unchanged and still guardrails. What was wrong was the framing. "Part of the contract"
pulls in `[CONTRACT-2]`'s versioning discipline, and implies external consumers must be notified of a
model swap. Usually they must not be, because their contract is the schema (`[AGENTIC-4]`), which a new
model can satisfy exactly. The pin's value is internal: reproducibility, a forensic trail, a rollback
target, and an eval gate a floating alias would bypass with no commit and no review. Where external
compatibility does depend on the exact model, it *is* a published contract. Decide that deliberately
rather than by default.

**`[WEB-2]` / `[WEB-4]` / `[WEB-6]` — the web default is reversed.** `[WEB-2]` preferred microfrontends
and `[WEB-6]` called an integrated frontend "the honest fallback", while `[WEB-4]` — an **`[auto]`** rule —
banned import edges between panel directories unconditionally. The sanctioned fallback was therefore
still forced to communicate over a runtime channel across a boundary that does not exist at runtime: one
bundle, one process, one deployment, and an untyped bus.

The reasoning behind the old default was sound, and the conclusion did not follow. Rich UI is read fan-in,
and a dashboard should be many slices. Both are **structural** properties, obtained from capability
slicing alone. Microfrontends are about **deployment**. `[WEB-6]` is therefore now the default, meaning
one integrated frontend organized by capability slice. `[WEB-2]` is the escalation, adopted for a named
requirement: independent deployment, independent team ownership, runtime isolation, differing frameworks,
or independently versioned surfaces. "The frontend is feature-rich" is not one of them. Each rule keeps
its own subject. `[WEB-2]` is still the microfrontend rule, and `[WEB-6]` is still the integrated-frontend
rule, so an existing citation of either still means what it meant.

`[WEB-4]` is **loosened** to match: depend only on another slice's published surface, which is a typed
import in an integrated frontend and a channel with no import edge where runtime isolation is claimed.
`[COMPOSE-1]` does not relax. "Published surface" means a deliberate export, never a deep path into
another slice's components, hooks, or store.

**`[STATE-5]` — state ownership moves from the slice to the feature package.** The rule said "every
table, file, or bucket has **exactly one owning slice**", `[STATE-1]` keeps queries slice-local, and
`[COMPOSE-1]` sends any second reader through the owner's published capability. Together those made
ordinary CRUD ill-formed: `expense/add`, `expense/edit`, `expense/delete` and `expense/list` all touch one
table, and `[GROW-3]` listed "two slices write the same table" as a signal to split the app. The strictly
compliant alternative was worse: a write slice publishing a read capability for its own siblings, which is
the owning slice becoming the repository `[STATE-2]` exists to prevent.

Ownership is now the **feature package**, with the schema defined once inside it. Slices in the owning
package reach the table directly. A slice in another package still goes through a published capability.
`[GROW-3]`'s signal is rescoped to **two feature packages** writing one table, which was always the real
signal. **What you must now satisfy:** nothing new. This is a loosening, and it ratifies what
[`examples/cli-slice.md`](./examples/cli-slice.md) already did. The guard is explicit, though. Package
ownership is **not** permission for a shared `expense/queries` module. The ownership boundary moved. The
locality boundary did not, and `[STATE-1]` now says so at package scale.

**`[STRUCT-2]` — the feature package is defined, and stopped being a synonym for "slice".** The two spines
disagreed: `ARCHITECTURE.md` showed `category/` containing `add` and `list` (a container of slices), while
`CONVENTIONS.md`'s placement diagram labelled the slice box "a feature package" (the same thing). With
`[STATE-5]` now hanging ownership on the package, that ambiguity had to go. A feature package holds the
slices of one capability and owns their state. It is a container, not a sixth category, which is why
`[MODEL-1]` does not list it. `CONVENTIONS.md` gains a feature-package row in the "capability is
scale-relative" table, since that is exactly the scale that was missing from it.

**The examples were pinned to a version that no longer existed.** All three, plus the audit skill, said
"written against Coral 0.4.0" while `VERSION` said `0.5.0`. That is `[VER-3]`'s own failure mode,
committed by the reference material, which is worse than committing it downstream because this is what
people copy. It is fixed, and `scripts/check-versions.mjs` now fails the build on a lagging declaration,
so bumping it is a claim that the page was re-read against the current rules.

---

## 0.5.0 — 2026-08-08

**Every rule is now findable in one place, and every appendix now carries a contract.** No rule was added,
tightened, or retired. Two `[guide]` rules were reworded for clarity, which under `[VER-2]` is what makes
this a **minor** bump rather than a patch.

**The six appendices gain an Agent Execution Contract.** Only the three spines carried one before. The
build's contract-completeness check is opt-in by marker. It verifies that every `[auto]` and `[review]`
rule defined in a document appears in that document's contract, so it had been skipping the appendices
entirely. That left 58 rules with no condensed form and nothing noticing. An agent building a CLI could
load `ARCHITECTURE.md`'s contract in full and still be missing all nine normative `CLI-` rules. Each
appendix now ends with its own contract, and the check covers it. An appendix contract **adds to** the app
spine's rather than replacing it, so building a CLI means loading both.

**`rules.md` — every rule on one page.** 174 rules across nine documents, grouped by document, each with
its enforcement class and a one-line statement, and each ID linking to its definition. The documents
define a rule once and point at it, which is right for reading and useless for looking one up. Nothing
answered *what rules exist?* or *show me every `[auto]` rule*, and the appendices were the worst case: 67
rules discoverable only by reading the file that holds them.

The page is generated (`npm run rules:index`), and the build fails if it falls behind the documents. That
is the only version of this worth having, because a hand-maintained index is a second copy of 174 rules,
and the second copy is the one that goes stale. Statements come from the Agent Execution Contracts, so the
index inherits their completeness guarantee instead of carrying a parallel set of summaries nobody
maintains. That is the other reason the appendices needed contracts first.

**`[BUCKET-2]` and `[SYS-TEST-4]` reworded.** These are the two clarifications. `CONVENTIONS.md` requires
a rule's first sentence to be the rule, *complete and quotable on its own*, and generating an index that
quotes exactly that sentence is what exposed these two failing it. `[BUCKET-2]` opened with *"These names
destroy locality and predictability"*. *These names* referred to `[BUCKET-1]`'s list one rule earlier, so
the sentence carried nothing on its own. It now reads *"Generic catch-all names"*. `[SYS-TEST-4]` opened
with a fragment ending in a colon that ran straight into its list of tools. It is now a sentence. Neither
change alters what either rule requires.

**An on-ramp for human readers, on `index.md` and `README.md`. Patch-level: no rule was added, tightened,
loosened, or retired, and nothing about conformance changed.**

The document set was written for agents, which load whole files and are unaffected by the order the ideas
arrive in. For a person reading top to bottom, that produced a set where every definition precedes its
example. The seven-noun vocabulary table opens `CONVENTIONS.md`, while the first directory layout is four
documents away in `examples/`. The landing page and the README both opened with the same taxonomy.

The site's landing page therefore now carries the explanation the spines deliberately do not. It gives a
worked directory layout first, then the four kinds of code named against it, then the three scales, then
the four properties that every rule traces back to. Those four were stated only in `CONVENTIONS.md`'s
operating-model section until now, roughly halfway into the file. They are *paraphrased* on the landing
page, not moved, and the precise statement stays where `[AGENT-1]` needs it. Where a rule already says
something, the on-ramp cites it (`[BUCKET-1]`, `[SCOPE-2]`, `[DUP-2]`), so the build resolves the link
rather than a second copy drifting.

The landing page's four-card feature grid is gone with it. The cards predated the on-ramp, when they were
the only content on the page. Once the prose existed, each card was a shorter and worse-worded preview of
a section directly beneath it. Two facts they carried that the prose did not moved into the prose: the
promotion gate for a crosscut, and the names of the three enforcement classes.

`README.md` loses its copy of the taxonomy and its numbered reading list. The reading order existed in
three places, and `CONVENTIONS.md` is the one an agent loads. What is left is what only a repository
README can answer: what is in here, how to run the linter, how to install the audit skill, and how to
build the docs.

The spines keep their density. Prose tuned for a human reader would cost them the property that makes them
work as agent input, and the split between explanation and Agent Execution Contract already handles that
tension one layer down. Two *orderings* changed, for the same reason the on-ramp exists: both put an
abstraction ahead of the concrete thing that makes it legible.

`CONVENTIONS.md` now defines **forbidden bucket** and **drift** after the canonical slice instead of
immediately under the vocabulary table. Both are named for what a crosscut is *not*, so they were being
defined by contrast with something the reader had not yet seen — and they made the file's first movement
two prohibitions.

`ARCHITECTURE.md` now opens with the app layout that was previously in §6, 219 lines in, so its
twenty-two rule sections have a concrete thing to attach to. The tree is named rather than
parameterised (`expenses/`, `db`, `config`, `errors` in place of `<app>/` and `<crosscuts>`), and §6 links
up to it rather than carrying a second copy. No rule text moved in either file.

`CONVENTIONS.md` also loses its **Why "Coral"?** section. It spent a figure, a paragraph and a four-row
table teaching a biology vocabulary of polyp, skeleton, colony and reef, and then told the reader the
vocabulary was ornamental. It was. Those four words appear nowhere else in the document set, so the
section's own claim that they turn up "in a heading or an aside" was never true. The one engineering idea
inside it, the same shape repeating at every scale, is not a metaphor and does not need one. It is the
three-scale invariant, and the landing page now states it directly. The architecture is called Coral, and
that is all the section established that survives it.

---

## 0.4.0 — 2026-08-05

**A vocabulary pass. No rule's *substance* changed — three nouns were renamed, one family was renumbered,
and one clarification was added.** A **minor** bump under the `0.y.z` clause: renaming a family retires ten
IDs and publishes ten, which is major after `1.0.0`.

**`horizontal` → `crosscut`.** The old name collided with an anti-pattern Coral forbids. In common usage a
*horizontal slice* **is** a layer, and `[MODEL-2]`, `[STATE-2]` and `[BUCKET-1]` exist to forbid exactly
that. The word therefore named both the sanctioned thing and the banned thing, and a reader's prior
knowledge worked against them. `crosscut` cannot be misread as a layer, and it makes the governing family
self-documenting. `XCUT` already abbreviated *crosscutting*, so **no rule ID changed**. `tools/coral-lint`
renames its config key to match: `[coral].horizontals` → `[coral].crosscuts`.

**`vertical` dropped as a term.** It only ever appeared as a gloss on `slice`, and naming an axis invited a
question it could not answer: *is there a horizontal slice too?* A slice is a slice.

**`bus` → `channel`, and `[BUS-1..10]` → `[CHAN-1..10]`.** `bus` was correct as a *form* and wrong as the
*genus*. A bus means broker middleware, while a Coral bus was also a plain synchronous HTTP call. The old
`BUS-2` had to say "an **actual** message bus" to recover the ordinary meaning, and the system diagram
showed a bus containing a bus. `channel` is the genus. A message bus is one of its three forms, restored
to its specific sense. The ID mapping, one-to-one and in order:

| Retired | Replaced by | | Retired | Replaced by |
|---|---|---|---|---|
| `BUS-1` | `[CHAN-1]` | | `BUS-6` | `[CHAN-6]` |
| `BUS-2` | `[CHAN-2]` | | `BUS-7` | `[CHAN-7]` |
| `BUS-3` | `[CHAN-3]` | | `BUS-8` | `[CHAN-8]` |
| `BUS-4` | `[CHAN-4]` | | `BUS-9` | `[CHAN-9]` |
| `BUS-5` | `[CHAN-5]` | | `BUS-10` | `[CHAN-10]` |

**This is a deliberate break of `[VER-1]`, and the second and last one.** Append-only means a family is
never renumbered, so renaming `BUS` is what that rule forbids. It is taken anyway, on the same grounds as
the `0.1.0` alias deletion recorded below. Coral is pre-`1.0.0`, the rule set is declared unstable, and no
project targets `0.3.0`. After `1.0.0` the answer would have been to keep the name. If you find `BUS-4`
cited in an old commit or review comment, the table above is the translation.

**New: `[CHAN-2]` gains a "not middleware" clarification.** `CONVENTIONS.md` also gains a short section
stating that a channel **is** a published contract at app scale. It is the same idea at a different rank,
distinguished by carrying delivery semantics (`[CHAN-5]`, `[CHAN-9]`, `[CHAN-10]`) that have no meaning at
slice scale. Both close the same gap: nothing in Coral requires a broker.

**Unchanged, after review:** `composition root`, `published contract`, `app` and `system`. `composition
root` is the established term from the dependency-injection literature, and `root` alone collides with
DDD's *aggregate root*. For `published contract`, the alternative `interface` names the *consumer*-side
dependency a slice declares, which is the opposite direction, and is the distinction `[STATE-2]` turns
on.

---

## 0.3.0 — 2026-07-30

**Every core appendix is now complete, which is the `1.0.0` condition** — see the note at the end for why
`1.0.0` was not cut here.

**`web.md` is complete.** Its last two slots are filled:

- **`[WEB-11]`** `[review]` — server state is the source of truth. Client state is a **cache of it**,
  owned by the slice that fetched it, and never the only place a fact exists. This is `[STATE-6]` in the
  browser, where a hard refresh, a new tab and a cold load *are* the empty-cache case. The empty case is
  therefore the second-most-common way a page loads, not an edge case. Invalidation is owned by the slice
  that caused the change, which then publishes on the channel (`[WEB-4]`). No panel reaches into another's
  cache, which is what prevents a global read-write store arriving one convenience at a time. Optimistic
  updates are a *display* concession, and must reconcile and surface failure. Never-sent state is the one
  genuinely client-owned kind: form drafts, scroll position, and expand/collapse.
- **`[WEB-12]`** `[review]` — a behavior test drives the slice **through the surface a user or caller
  touches**, and asserts the observable contract. It rules out component-internal state, markup snapshots
  (which assert *shape*, so they fail on every redesign and pass on every wrong total), and mocking the
  capability call the slice exists to make. Two additions are mandatory: an authorization test at the
  boundary, because `[WEB-7]` regresses silently, and for microfrontends a contract test on the panel
  channel.

**`agentic-app.md` is now an ADDENDUM, not a PARTIAL appendix.** The distinction is about provenance
rather than completeness. Nobody here has built an agentic app, so the page is written from reading and
from principle. Writing a blueprint for something you have not built produces speculation in the form of
guidance, and an agent cannot tell the difference from the page. The label is how it tells.

An addendum sits **outside the `1.0.0` condition and outside the version discipline**: it may change
substantially without a major bump, though its rule IDs remain permanent (`[VER-1]`) so citations stay
valid. It graduates to a core appendix when someone has built the thing and the rules survived contact
with it. Its **safety guardrails** hold regardless: the harness, untrusted model output and prompt
injection, never exact-matching model text, and never floating the model identifier. Only the construction
advice is provisional.

`[ORCH-4]` in `SYSTEM.md` now states the harness's five duties **in full**, so a core-spine rule no longer
depends on an addendum for its meaning. It still points at `[AGENTIC-5]` for elaboration.

**Also:** `[VER-2]` gained the release-versus-commit clause, and the definition of the `1.0.0` condition
narrowed from "every appendix" to "every **core** appendix" as a consequence of the addendum category.

**Rules: 172 → 174.**

### Why this is 0.3.0 and not 1.0.0

The `1.0.0` condition is met, and `1.0.0` is deliberately being held back anyway.

`1.0.0` is a stability promise, and **50 of these 174 rules were authored by an agent across a single
session**. That includes two appendices in full (`[LIB-1..13]`, `[GHA-1..12]`) and two new families
(`[CONC-1..5]`, `[CONFIG-1..4]`). Most of the rest were reviewed in conversation as they were written. The
two appendices have not yet been read line by line by a human. Coral's own operating model says agents
write and humans review. Making a stability promise before the review half has happened would contradict
the document set at the point it claims to be trustworthy.

Expect several more `0.x` iterations. `1.0.0` is cut when the rule set has been read, not only when it is
structurally complete.

## 0.2.0 — 2026-07-29

**Contract versioning, filled in for the three appendices that lacked it.** Three rules, and they are
three genuinely different answers rather than one answer repeated:

- **`[BE-7]`** `[review]` — version the HTTP API with a **URL prefix** (`/v1`), advanced only for a
  breaking change. Nothing additive bumps it. Repurposing a field is breaking even under the same name.
  Removal needs a version step, with deprecation first. The *spelling* is a stated default, not
  architecture. Header or media-type versioning is equally valid, and deviating is an **Exception** in the
  project's `CORAL.md` rather than a violation. What is not acceptable is leaving it undecided, or varying
  it between services in one system.
- **`[WEB-10]`** `[review]` — the UI's stable contract is its **route/URL structure**. This slot differs
  from every other app type because a route has no version prefix and no deprecation path. A bookmark
  cannot be asked to migrate. Repurposing a path is the worse failure, because nothing errors. Old links
  keep resolving and show the wrong thing. Moving a route requires a redirect kept indefinitely.
- **`[AGENTIC-12]`** `[review]` — the **model identifier and prompt version are part of the contract**,
  and changing either requires re-running evals before ship. Pin the model. Never float to "latest", or
  the contract can change with no commit and no review. Record the model and prompt version with each
  stored result.

**Appendix status is now named rather than blanket-labelled.** "PARTIAL" told a reader not to trust a page
without saying which part, so an agent either over-trusted it or re-derived everything. An appendix is now
**complete** when every slot carries either an app-type rule or an explicit "spine-sufficient" note.
"Deferred to the spine" is an answer, not a gap. Any slot that is neither is listed under *slots still to
fill* on the appendix itself.

- `backend.md` is now **complete** (contract versioning was its last open slot)
- `cli.md`, `library.md`, `gh-action.md` were already complete
- `web.md`: two slots open, state/effects and testing
- `agentic-app.md`: two slots open, composition root and observability

`[VER-2]` gained the major-version-zero clause described above, and now ties `1.0.0` to all six appendices
being complete.

**Rules: 169 → 172.**

---

## 0.1.0 — 2026-07-29

First versioned release. Everything before this point was unversioned drafting, so this is a baseline
rather than a list of changes.

**Baseline: 169 rules across 31 families.** The full inventory with enforcement classes is `rules.lock`.
From 0.2.0 onward, entries name the affected rule IDs individually.

**`[VER-1]`'s append-only guarantee starts here.** During pre-versioned drafting, 27 alias rule IDs were
deleted: `[PLACE-*]`, `[FORBID-*]`, `[SHARE-*]`, `[SEM-*]`, `[EO-*]`, `[T-*]` and `[SYS-*]`. Each had
restated an existing rule under a second name. They predate `rules.lock`, so if you find one cited in an
old commit or review comment, it is a real ID that legitimately no longer exists. The promise that an ID
never disappears applies from `0.1.0` forward, not across the whole of git history.

Families, by document:

| Document | Families |
|---|---|
| `CONVENTIONS.md` | `AGENT`, `VER` |
| `ARCHITECTURE.md` | `SCOPE`, `MODEL`, `BOUND`, `ROOT`, `STRUCT`, `BUCKET`, `XCUT`, `DUP`, `COMPOSE`, `EFFECT`, `STATE`, `CONC`, `CONFIG`, `IDEM`, `ERR`, `OBS`, `CONTRACT`, `TRUST`, `TEST`, `GROW` |
| `SYSTEM.md` | `CHAN`, `ORCH`, `SYS-TEST` |
| `appendix/*` | `CLI`, `BE`, `WEB`, `AGENTIC`, `LIB`, `GHA` |

`appendix/library.md` and `appendix/gh-action.md` are written. `appendix/backend.md`, `appendix/web.md`
and `appendix/agentic-app.md` are marked PARTIAL and carry "remaining slot notes". Those gaps are known,
and will close in later minor versions.

What this baseline guarantees, and what the build enforces on every commit:

- every rule carries exactly one enforcement class — `[auto]` / `[review]` / `[guide]`
- every rule-ID citation resolves to a definition
- every `[auto]` and `[review]` rule appears in its document's Agent Execution Contract, so the contract
  is the complete normative surface
- every rule ID present in `rules.lock` still exists, with an unchanged class
- every in-site link fragment resolves

Not part of the versioned rule set, and free to change without a bump:
`tools/coral-lint` (an optional reference implementation of some `[auto]` checks — adopting it is a
human's decision, and it is never invoked by the audit skill), the VitePress site configuration, and the
build scripts.
