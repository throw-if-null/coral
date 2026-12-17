# Start here

This page is the route to a first Coral project. It gives the smallest configuration, and it maps the
questions that come up while writing code to the rules that answer them.

Rules are cited by ID, such as `[BOUND-2]`. Hover over a citation to read the rule's one-line statement.
Follow the link for the definition and its reasoning. Nobody is expected to remember the IDs.

## 1. Learn five words

Every unit of code in a Coral codebase is a slice, a crosscut, an adapter, the composition root, or a
published contract (`[MODEL-1]`). [The five kinds of code](/#the-five-kinds-of-code) defines them against
a small example. Read that section before the rest of this page.

## 2. Choose a configuration

A project decides how much of Coral it takes on. The decision is recorded in one file, `CORAL.md`, at the
project root (`[VER-6]`).

| Configuration | Applicable rules | Use it when |
|---|---|---|
| **Smallest**: the kernel only | the 12 [kernel](/CONVENTIONS#the-coral-kernel) rules | you want to try Coral's ownership model, or to adopt Coral in an existing codebase without changing its layout |
| **Recommended**: the kernel, the [production baseline](/PRODUCTION), and one app profile | the kernel, the baseline, and the profile for the app's shape | you are starting an application that will run in production |

The kernel cannot be declined. Every other layer applies only when `CORAL.md` names it.
[What applies to a project](/CONVENTIONS#what-applies-to-a-project) is the complete description.

The kernel governs ownership. It does not prescribe a directory layout. The layout on the
[home page](/#what-that-looks-like) belongs to the production baseline.

## 3. Write `CORAL.md`

The smallest configuration is this record. Replace `<version>` with the Coral release that the project
pins (`[VER-3]`).

````markdown
# Coral adherence — <project name>

```yaml coral
targets: "<version>"
scales:
  - app
adopts: {}
exceptions: []
extensions: []
```
````

For the recommended configuration, copy
[`templates/CORAL.md`](https://github.com/throw-if-null/coral/blob/main/templates/CORAL.md) instead.

## 4. Generate the contract and give it to the agent

`CORAL-CONTRACT.md` is a generated file that holds every rule the project is answerable to, one line per
rule. An agent loads this file. It does not load the Coral documents.

[Start a project](https://github.com/throw-if-null/coral/blob/main/README.md#start-a-project) in the
README holds the commands: how to generate the contract, how to verify it in CI, and what the agent
instructions file must say.

## 5. Find the rule for a question

The table covers the kernel. Each of the 12 kernel rules appears in it once.

| Question | Answer | Rule |
|---|---|---|
| I am adding a command, an endpoint, or an event handler. Where does it go? | In one slice that owns the trigger end to end. | `[BOUND-2]` |
| What kind of code is this? | One of the five kinds. [Placing new code](/CONVENTIONS#placing-new-code) has the decision diagram. | `[MODEL-1]` |
| Two slices contain similar code. Do I extract it? | Only when the code is cross-cutting and the copies must not diverge. Otherwise leave the duplication. | `[XCUT-1]` |
| One slice needs something from another slice. | Depend on what the other slice publishes. Do not import its internals. | `[COMPOSE-1]` |
| How does a unit of code get its dependencies and configuration? | It declares the ones it uses at its own boundary, and composition supplies them. | `[DEPS-1]` |
| How do I report a failure? | Through the one error model that the app declares. A boundary presents the error, and a slice does not. | `[ERR-1]` |
| What test do I write? | A test that exercises the entry point and asserts the observable contract. | `[TEST-1]` |
| More than one answer fits, or none does. | Take the reversible option, mark it, and surface it for human review. | `[AGENT-2]` |
| The project needs to break a rule, or to add a local one. | A human decides and records it in `CORAL.md`. An agent does not. | `[AGENT-4]`, `[VER-5]` |
| Which version of Coral applies, and how much of it? | The version and the layers that `CORAL.md` declares. | `[VER-3]`, `[VER-6]` |

The [rule index](/rules) lists every rule, including the rules of the layers a project adopts.

## 6. See it applied

- [A CLI in Python](/examples/cli-slice): two slices.
- [An HTTP endpoint in Go](/examples/go-api-slice): an executable project with its `CORAL.md` and its
  generated contract.
- [A real backend service reviewed against Coral](/examples/backend-review): what the rules found, and
  where they would have been wasted effort.

[Where this does not fit](/#where-this-does-not-fit) states the limits of the architecture.
